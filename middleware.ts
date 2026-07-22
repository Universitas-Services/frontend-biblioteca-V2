import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { ROLE_HOME_ROUTES } from '@/lib/permissions/roleAccess';
import type { Role } from '@/types/role.types';

const AUTH_COOKIE = 'universitas-auth-token';

const PUBLIC_ROUTES = ['/login', '/forgot-password', '/403', '/404'] as const;

/** Prefijo URL permitido por cada rolActivo */
const ROLE_PATH_PREFIX: Record<Role, string> = {
  curador: '/curador',
  coordinador_curaduria: '/coordinador',
  revisor: '/revisor',
  supervisor_juridico: '/supervisor',
  supervisor_editorial: '/supervisor',
  supervisor_seo: '/supervisor',
  administrador: '/admin',
  gestor_ia: '/ia',
};

const ROLE_ROUTE_PREFIXES = [
  '/curador',
  '/coordinador',
  '/revisor',
  '/supervisor',
  '/admin',
  '/ia',
] as const;

interface TokenPayload {
  rolActivo?: Role;
  mustChangePassword?: boolean;
}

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

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET no está definido en las variables de entorno');
  }
  return new TextEncoder().encode(secret);
}

async function verifyToken(token: string): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    return {
      rolActivo: payload.rolActivo as Role | undefined,
      mustChangePassword: Boolean(payload.mustChangePassword ?? false),
    };
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE)?.value;

  // --- EXTRA: usuario autenticado en /login ---
  if (matchesRoute(pathname, '/login') && token) {
    const payload = await verifyToken(token);
    if (payload) {
      if (payload.rolActivo && payload.rolActivo in ROLE_HOME_ROUTES) {
        return NextResponse.redirect(
          new URL(ROLE_HOME_ROUTES[payload.rolActivo], request.url),
        );
      }
      return NextResponse.redirect(new URL('/select-role', request.url));
    }
  }

  // Rutas públicas
  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  // ═══════════════════════════════════════
  // Capa 1 — Token
  // ═══════════════════════════════════════
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  const payload = await verifyToken(token);
  if (!payload) {
    const response = NextResponse.redirect(new URL('/login', request.url));
    response.cookies.delete(AUTH_COOKIE);
    return response;
  }

  // ═══════════════════════════════════════
  // Capa 2 — Rol Activo (rutas de roles)
  // ═══════════════════════════════════════
  if (isRoleRoute(pathname)) {
    if (!payload.rolActivo) {
      return NextResponse.redirect(new URL('/select-role', request.url));
    }

    if (!roleMatchesPath(payload.rolActivo, pathname)) {
      return NextResponse.redirect(new URL('/403', request.url));
    }
  }

  // ═══════════════════════════════════════
  // Capa 3 — Contraseña temporal
  // ═══════════════════════════════════════
  if (
    payload.mustChangePassword === true &&
    !matchesRoute(pathname, '/change-password')
  ) {
    return NextResponse.redirect(new URL('/change-password', request.url));
  }

  // /select-role (intermedia: token sí, rolActivo no) y resto de rutas protegidas
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Excluye:
     * - _next/static
     * - _next/image
     * - favicon.ico
     * - archivos con extensión (.*\\..*)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
};
