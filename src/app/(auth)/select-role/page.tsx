import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/getCurrentUser';
import { AuthSplitShell } from '@/components/layouts/AuthSplitShell';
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
    <AuthSplitShell
      title="TU LLAVERO"
      subtitle="Elige la asignación funcional con la que trabajarás"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900">
          Cambio de Sombrero
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Hola, {user.nombres}. Selecciona un rol y tema activos.
        </p>
      </div>

      <SelectRoleCards asignaciones={user.asignaciones} />

      <form action={logoutAction} className="mt-4">
        <Button type="submit" variant="outline" className="w-full">
          Cerrar sesión
        </Button>
      </form>
    </AuthSplitShell>
  );
}
