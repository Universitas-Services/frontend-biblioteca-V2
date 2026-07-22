import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  COOKIE_ACCESS,
  COOKIE_ACTIVE_ASIGNACION,
  COOKIE_LEGACY_AUTH,
  COOKIE_SESSION,
} from '@/lib/auth/cookies';
import { ROLE_HOME_ROUTES } from '@/lib/permissions/roleAccess';
import type { ActiveAsignacion, Role } from '@/types/role.types';
import { ROLES } from '@/types/role.types';

const PUBLIC_ROUTES = ['/login', '/forgot-password', '/403', '/404'] as const;

const ROLE_PATH_PREFIX: Record<Role, string> = {
  [ROLES.CURADOR]: '/curador',
  [ROLES.COORDINADOR_CURADURIA]: '/coordinador',
  [ROLES.REVISOR]: '/revisor',
  [ROLES.SUPERVISOR_JURIDICO]: '/supervisor',
  [ROLES.SUPERVISOR_EDITORIAL]: '/supervisor',
  [ROLES.SUPERVISOR_SEO]: '/supervisor',
  [ROLES.ADMINISTRADOR]: '/admin',
  [ROLES.GESTOR_IA]: '/ia',
};

const ROLE_ROUTE_PREFIXES = [
  '/curador',
  '/coordinador',
  '/revisor',
  '/supervisor',
  '/admin',
  '/ia',
] as const;

function matchesRoute(pathname: string, route: string): boolean {
  return pathname === route || pathname.startsWith(`${route}/`);
}

function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some((route) => matchesRoute(pathname, route));
}

function isRoleRoute(pathname: string): boolean {
  return ROLE_ROUTE_PREFIXES.some((prefix) => matchesRoute(pathname, prefix));
}

function roleMatchesPath(rolActivo: Role, pathname: string): boolean {
  const prefix = ROLE_PATH_PREFIX[rolActivo];
  return matchesRoute(pathname, prefix);
}

function parseSession(raw?: string): {
  mustChangePassword?: boolean;
} | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { mustChangePassword?: boolean };
  } catch {
    return null;
  }
}

function parseActive(raw?: string): ActiveAsignacion | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ActiveAsignacion;
  } catch {
    return null;
  }
}

function clearAuthCookies(response: NextResponse) {
  response.cookies.delete(COOKIE_ACCESS);
  response.cookies.delete(COOKIE_SESSION);
  response.cookies.delete(COOKIE_ACTIVE_ASIGNACION);
  response.cookies.delete(COOKIE_LEGACY_AUTH);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get(COOKIE_ACCESS)?.value;
  const session = parseSession(request.cookies.get(COOKIE_SESSION)?.value);
  const active = parseActive(
    request.cookies.get(COOKIE_ACTIVE_ASIGNACION)?.value,
  );

  if (matchesRoute(pathname, '/login') && accessToken && session) {
    if (session.mustChangePassword) {
      return NextResponse.redirect(new URL('/change-password', request.url));
    }
    if (active?.rol && active.rol in ROLE_HOME_ROUTES) {
      return NextResponse.redirect(
        new URL(ROLE_HOME_ROUTES[active.rol], request.url),
      );
    }
    return NextResponse.redirect(new URL('/select-role', request.url));
  }

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  if (!accessToken || !session) {
    const response = NextResponse.redirect(new URL('/login', request.url));
    clearAuthCookies(response);
    return response;
  }

  if (
    session.mustChangePassword === true &&
    !matchesRoute(pathname, '/change-password')
  ) {
    return NextResponse.redirect(new URL('/change-password', request.url));
  }

  if (isRoleRoute(pathname)) {
    if (!active?.rol) {
      return NextResponse.redirect(new URL('/select-role', request.url));
    }

    if (!roleMatchesPath(active.rol, pathname)) {
      return NextResponse.redirect(new URL('/403', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
