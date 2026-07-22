import 'server-only';

import { redirect } from 'next/navigation';
import type { Role, User } from '@/types/role.types';

export function enforceRoleAccess(
  user: User | null,
  allowedRoles: Role | Role[],
): asserts user is User {
  if (!user) {
    redirect('/login');
  }

  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

  if (!user.rolActivo || !roles.includes(user.rolActivo)) {
    redirect('/403');
  }
}
