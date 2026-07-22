import { UniversitasLogo } from '@/components/ui/universitas-logo';
import { ChangePasswordForm } from '@/components/forms/ChangePasswordForm';

export default function ChangePasswordPage() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <UniversitasLogo className="mb-8" />
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-slate-900">
          Primer acceso
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Establece tu clave definitiva.
        </p>
      </div>
      <ChangePasswordForm />
    </div>
  );
}
