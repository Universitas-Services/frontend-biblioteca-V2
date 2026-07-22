import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/getCurrentUser';
import { UniversitasLogo } from '@/components/ui/universitas-logo';
import { SelectRoleCards } from '@/components/forms/SelectRoleCards';
import { logoutAction } from '@/lib/actions/authActions';
import { Button } from '@/components/ui/button';

export default async function SelectRolePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  if (user.mustChangePassword) {
    redirect('/change-password');
  }

  return (
    <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <UniversitasLogo className="mb-6" />
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-slate-900">
          Cambio de Sombrero
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Hola, {user.nombres}. Elige la asignación funcional con la que
          trabajarás.
        </p>
      </div>

      <SelectRoleCards asignaciones={user.asignaciones} />

      <form action={logoutAction} className="mt-4">
        <Button type="submit" variant="outline" className="w-full">
          Cerrar sesión
        </Button>
      </form>
    </div>
  );
}
