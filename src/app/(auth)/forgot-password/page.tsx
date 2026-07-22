import { AuthSplitShell } from '@/components/layouts/AuthSplitShell';
import { ForgotPasswordForm } from '@/components/forms/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <AuthSplitShell
      title="RECUPERAR"
      subtitle="Restablece el acceso a tu cuenta interna"
    >
      <div className="mb-8 md:hidden">
        <p className="text-xs font-semibold tracking-[0.2em] text-indigo-600">
          UNIVERSITAS
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">Recuperar</h1>
      </div>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900">
          ¿Olvidaste tu contraseña?
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Ingresa tu correo institucional para continuar.
        </p>
      </div>
      <ForgotPasswordForm />
    </AuthSplitShell>
  );
}
