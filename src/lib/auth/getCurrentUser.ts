import 'server-only';

import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import type { User } from '@/types/role.types';

const AUTH_COOKIE = 'universitas-auth-token';

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET no está definido en las variables de entorno');
  }
  return new TextEncoder().encode(secret);
}

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;

  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, getJwtSecret());

    // DiscoveryToken (asignaciones) o AccessToken (rolActivo + temaActivo)
    return {
      id: String(payload.id ?? payload.sub ?? ''),
      email: String(payload.email ?? ''),
      nombres: String(payload.nombres ?? ''),
      apellidos: String(payload.apellidos ?? ''),
      isActivo: Boolean(payload.isActivo ?? true),
      mustChangePassword: Boolean(payload.mustChangePassword ?? false),
      asignaciones: Array.isArray(payload.asignaciones)
        ? (payload.asignaciones as User['asignaciones'])
        : [],
      ...(payload.rolActivo != null
        ? { rolActivo: payload.rolActivo as User['rolActivo'] }
        : {}),
      ...(payload.temaActivo != null
        ? { temaActivo: String(payload.temaActivo) }
        : {}),
    };
  } catch {
    return null;
  }
}
