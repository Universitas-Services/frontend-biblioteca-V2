'use server';

import { redirect } from 'next/navigation';
import { API_URL } from '@/lib/auth/cookies';
import {
  clearAuthSession,
  getAccessToken,
  getRefreshToken,
  readSessionUser,
  setActiveAsignacion,
  setAuthSession,
} from '@/lib/auth/session';
import { ROLE_HOME_ROUTES } from '@/lib/permissions/roleAccess';
import {
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
} from '@/lib/schemas/auth.schemas';
import type {
  ActiveAsignacion,
  AuthTokensResponse,
  Role,
} from '@/types/role.types';

type ActionResult =
  | { success: true; redirectTo?: string; message?: string }
  | { success: false; error: string };

function nestErrorMessage(body: unknown, fallback: string): string {
  if (!body || typeof body !== 'object') return fallback;
  const message = (body as { message?: string | string[] }).message;
  if (Array.isArray(message)) return message[0] ?? fallback;
  if (typeof message === 'string') return message;
  return fallback;
}

async function parseAuthResponse(
  response: Response,
): Promise<AuthTokensResponse | null> {
  const data = (await response.json().catch(() => null)) as
    | AuthTokensResponse
    | null;
  if (!data?.accessToken || !data?.refreshToken || !data?.user) {
    return null;
  }
  return data;
}

export async function loginAction(raw: unknown): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Datos inválidos',
    };
  }

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data),
      cache: 'no-store',
    });

    if (!response.ok) {
      const body = await response.json().catch(() => null);
      return {
        success: false,
        error: nestErrorMessage(body, 'Credenciales inválidas'),
      };
    }

    const data = await parseAuthResponse(response);
    if (!data) {
      return { success: false, error: 'Respuesta de autenticación inválida' };
    }

    await setAuthSession(data);

    if (data.user.mustChangePassword) {
      return { success: true, redirectTo: '/change-password' };
    }

    return { success: true, redirectTo: '/select-role' };
  } catch {
    return {
      success: false,
      error: 'No se pudo conectar con el servidor de autenticación',
    };
  }
}

export async function selectRoleAction(
  asignacion: ActiveAsignacion,
): Promise<ActionResult> {
  if (!asignacion?.rol || !asignacion?.temaPrincipal) {
    return { success: false, error: 'Asignación no válida' };
  }

  const accessToken = await getAccessToken();
  const sessionUser = await readSessionUser();
  if (!accessToken || !sessionUser) {
    return { success: false, error: 'Sesión no encontrada' };
  }

  const belongs = sessionUser.asignaciones.some((a) => {
    const sameRoleTema =
      a.rol === asignacion.rol && a.temaPrincipal === asignacion.temaPrincipal;
    if (!sameRoleTema) return false;
    if (asignacion.id && a.id) return a.id === asignacion.id;
    return true;
  });

  if (!belongs) {
    return {
      success: false,
      error: 'La asignación no pertenece a tu llavero',
    };
  }

  await setActiveAsignacion(asignacion);

  const home = ROLE_HOME_ROUTES[asignacion.rol as Role];
  return { success: true, redirectTo: home };
}

export async function changePasswordAction(
  raw: unknown,
): Promise<ActionResult> {
  const parsed = changePasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Datos inválidos',
    };
  }

  const accessToken = await getAccessToken();
  const sessionUser = await readSessionUser();
  if (!accessToken || !sessionUser) {
    return { success: false, error: 'Sesión no encontrada' };
  }

  const body: { newPassword: string; currentPassword?: string } = {
    newPassword: parsed.data.newPassword,
  };

  if (!sessionUser.mustChangePassword) {
    if (!parsed.data.currentPassword) {
      return {
        success: false,
        error: 'La contraseña actual es obligatoria',
      };
    }
    body.currentPassword = parsed.data.currentPassword;
  } else if (parsed.data.currentPassword) {
    body.currentPassword = parsed.data.currentPassword;
  }

  try {
    const response = await fetch(`${API_URL}/auth/change-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(body),
      cache: 'no-store',
    });

    if (!response.ok) {
      const errBody = await response.json().catch(() => null);
      return {
        success: false,
        error: nestErrorMessage(errBody, 'No se pudo actualizar la contraseña'),
      };
    }

    const data = await parseAuthResponse(response);
    if (!data) {
      return { success: false, error: 'Respuesta de autenticación inválida' };
    }

    await setAuthSession(data);
    return { success: true, redirectTo: '/select-role' };
  } catch {
    return {
      success: false,
      error: 'No se pudo conectar con el servidor de autenticación',
    };
  }
}

export async function forgotPasswordAction(
  raw: unknown,
): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Datos inválidos',
    };
  }

  const genericMessage =
    'Si el correo existe en el sistema, recibirá instrucciones para restablecer su contraseña.';

  try {
    await fetch(`${API_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data),
      cache: 'no-store',
    });
  } catch {
    // Siempre respuesta genérica (no filtrar existencia de email)
  }

  return { success: true, message: genericMessage };
}

export async function logoutAction(): Promise<void> {
  const accessToken = await getAccessToken();
  const refreshToken = await getRefreshToken();

  if (accessToken) {
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(
          refreshToken ? { refreshToken } : {},
        ),
        cache: 'no-store',
      });
    } catch {
      // Limpiar sesión local aunque falle el backend
    }
  }

  await clearAuthSession();
  redirect('/login');
}
