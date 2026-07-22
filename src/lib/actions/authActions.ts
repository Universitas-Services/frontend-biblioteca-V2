'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ROLE_HOME_ROUTES } from '@/lib/permissions/roleAccess';
import {
  changePasswordSchema,
  loginSchema,
} from '@/lib/schemas/auth.schemas';
import type { Role } from '@/types/role.types';

const AUTH_COOKIE = 'universitas-auth-token';
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

type ActionResult =
  | { success: true; redirectTo?: string }
  | { success: false; error: string };

async function setAuthCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  });
}

export async function loginAction(
  raw: unknown,
): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Datos inválidos' };
  }

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data),
      cache: 'no-store',
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;
      return {
        success: false,
        error: body?.message ?? 'Credenciales inválidas',
      };
    }

    const data = (await response.json()) as {
      token?: string;
      accessToken?: string;
      mustChangePassword?: boolean;
    };

    const token = data.token ?? data.accessToken;
    if (!token) {
      return { success: false, error: 'El servidor no devolvió un token' };
    }

    await setAuthCookie(token);

    if (data.mustChangePassword) {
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
  asignacionId: string,
): Promise<ActionResult> {
  if (!asignacionId) {
    return { success: false, error: 'Asignación no válida' };
  }

  const cookieStore = await cookies();
  const currentToken = cookieStore.get(AUTH_COOKIE)?.value;

  if (!currentToken) {
    return { success: false, error: 'Sesión no encontrada' };
  }

  try {
    const response = await fetch(`${API_URL}/auth/select-role`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${currentToken}`,
      },
      body: JSON.stringify({ asignacionId }),
      cache: 'no-store',
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;
      return {
        success: false,
        error: body?.message ?? 'No se pudo seleccionar el rol',
      };
    }

    const data = (await response.json()) as {
      token?: string;
      accessToken?: string;
      rolActivo?: Role;
    };

    const token = data.token ?? data.accessToken;
    if (!token || !data.rolActivo) {
      return {
        success: false,
        error: 'El servidor no devolvió el AccessToken completo',
      };
    }

    await setAuthCookie(token);

    return {
      success: true,
      redirectTo: ROLE_HOME_ROUTES[data.rolActivo],
    };
  } catch {
    return {
      success: false,
      error: 'No se pudo conectar con el servidor de autenticación',
    };
  }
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

  const cookieStore = await cookies();
  const currentToken = cookieStore.get(AUTH_COOKIE)?.value;

  if (!currentToken) {
    return { success: false, error: 'Sesión no encontrada' };
  }

  try {
    const response = await fetch(`${API_URL}/auth/change-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${currentToken}`,
      },
      body: JSON.stringify({ newPassword: parsed.data.newPassword }),
      cache: 'no-store',
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;
      return {
        success: false,
        error: body?.message ?? 'No se pudo actualizar la contraseña',
      };
    }

    const data = (await response.json().catch(() => null)) as
      | { token?: string; accessToken?: string }
      | null;

    const token = data?.token ?? data?.accessToken;
    if (token) {
      await setAuthCookie(token);
    }

    return { success: true, redirectTo: '/select-role' };
  } catch {
    return {
      success: false,
      error: 'No se pudo conectar con el servidor de autenticación',
    };
  }
}

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE);
  redirect('/login');
}
