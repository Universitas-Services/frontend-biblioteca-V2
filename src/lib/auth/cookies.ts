export const COOKIE_ACCESS = 'universitas-access-token';
export const COOKIE_REFRESH = 'universitas-refresh-token';
export const COOKIE_SESSION = 'universitas-session';
export const COOKIE_ACTIVE_ASIGNACION = 'universitas-active-asignacion';

/** @deprecated legacy single-token cookie — cleared on logout */
export const COOKIE_LEGACY_AUTH = 'universitas-auth-token';

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

export const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};
