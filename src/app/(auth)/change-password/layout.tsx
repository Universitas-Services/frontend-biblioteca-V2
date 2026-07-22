import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/getCurrentUser';

export default async function ChangePasswordLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  // No llama enforcePasswordChanged: esta ruta es la excepción
  if (user.mustChangePassword === false) {
    redirect('/select-role');
  }

  return <>{children}</>;
}
