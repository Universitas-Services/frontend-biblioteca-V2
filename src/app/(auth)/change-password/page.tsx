import { AuthSplitShell } from '@/components/layouts/AuthSplitShell';
import { ChangePasswordForm } from '@/components/forms/ChangePasswordForm';
import { getCurrentUser } from '@/lib/auth/getCurrentUser';

export default async function ChangePasswordPage() {
  const user = await getCurrentUser();
  const requireCurrent = user?.mustChangePassword === false;

  return (
    <AuthSplitShell
      title="SEGURIDAD"
      subtitle="Establece tu clave definitiva para continuar"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900">Primer acceso</h2>
        <p className="mt-1 text-sm text-slate-500">
          Establece tu clave definitiva.
        </p>
      </div>
      <ChangePasswordForm requireCurrentPassword={requireCurrent} />
    </AuthSplitShell>
  );
}
