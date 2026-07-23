import type { ReactNode } from 'react';
import { getCurrentUser } from '@/lib/auth/getCurrentUser';
import { enforceRoleAccess } from '@/lib/auth/roleGuard';
import { enforcePasswordChanged } from '@/lib/auth/passwordGuard';
import { ROLES } from '@/types/role.types';
import { AdminShell } from '@/components/layouts/admin/AdminShell';

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();
  enforceRoleAccess(user, ROLES.ADMINISTRADOR);
  enforcePasswordChanged(user);

  return (
    <AdminShell
      user={{
        nombres: user.nombres,
        apellidos: user.apellidos,
        email: user.email,
      }}
    >
      {children}
    </AdminShell>
  );
}
