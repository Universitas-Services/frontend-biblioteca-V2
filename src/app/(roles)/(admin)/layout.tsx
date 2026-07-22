import type { ReactNode } from 'react';
import { getCurrentUser } from '@/lib/auth/getCurrentUser';
import { enforceRoleAccess } from '@/lib/auth/roleGuard';
import { enforcePasswordChanged } from '@/lib/auth/passwordGuard';
import { ROLES } from '@/types/role.types';
import { RoleShell } from '@/components/layouts/RoleShell';
import { RoleSidebar } from '@/components/layouts/sidebars';

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();
  enforceRoleAccess(user, ROLES.ADMINISTRADOR);
  enforcePasswordChanged(user);

  return (
    <RoleShell
      temaActivo={user.temaActivo}
      userName={`${user.nombres} ${user.apellidos}`}
      sidebar={<RoleSidebar rolActivo={user.rolActivo!} />}
    >
      {children}
    </RoleShell>
  );
}
