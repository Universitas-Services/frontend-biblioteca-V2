import 'server-only';

import { cookies } from 'next/headers';
import {
  COOKIE_ACCESS,
  COOKIE_ACTIVE_ASIGNACION,
  COOKIE_LEGACY_AUTH,
  COOKIE_OPTIONS,
  COOKIE_REFRESH,
  COOKIE_SESSION,
} from '@/lib/auth/cookies';
import type {
  ActiveAsignacion,
  AuthTokensResponse,
  User,
} from '@/types/role.types';

export function mapAuthUser(
  raw: AuthTokensResponse['user'],
  active?: ActiveAsignacion | null,
): User {
  return {
    id: raw.id,
    email: raw.email,
    nombres: raw.nombres,
    apellidos: raw.apellidos,
    isActivo: raw.isActivo ?? true,
    mustChangePassword: raw.mustChangePassword,
    asignaciones: raw.asignaciones ?? [],
    ...(active
      ? { rolActivo: active.rol, temaActivo: active.temaPrincipal }
      : {}),
  };
}

export async function setAuthSession(
  data: AuthTokensResponse,
): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_ACCESS, data.accessToken, COOKIE_OPTIONS);
  cookieStore.set(COOKIE_REFRESH, data.refreshToken, COOKIE_OPTIONS);
  cookieStore.set(
    COOKIE_SESSION,
    JSON.stringify(data.user),
    COOKIE_OPTIONS,
  );
  cookieStore.delete(COOKIE_LEGACY_AUTH);
}

export async function setActiveAsignacion(
  asignacion: ActiveAsignacion,
): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(
    COOKIE_ACTIVE_ASIGNACION,
    JSON.stringify(asignacion),
    COOKIE_OPTIONS,
  );
}

export async function clearAuthSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_ACCESS);
  cookieStore.delete(COOKIE_REFRESH);
  cookieStore.delete(COOKIE_SESSION);
  cookieStore.delete(COOKIE_ACTIVE_ASIGNACION);
  cookieStore.delete(COOKIE_LEGACY_AUTH);
}

export async function readSessionUser(): Promise<AuthTokensResponse['user'] | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(COOKIE_SESSION)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthTokensResponse['user'];
  } catch {
    return null;
  }
}

export async function readActiveAsignacion(): Promise<ActiveAsignacion | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(COOKIE_ACTIVE_ASIGNACION)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ActiveAsignacion;
  } catch {
    return null;
  }
}

export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_ACCESS)?.value ?? null;
}

export async function getRefreshToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_REFRESH)?.value ?? null;
}
