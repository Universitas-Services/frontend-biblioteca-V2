import { AuthSplitShell } from '@/components/layouts/AuthSplitShell';
import { LoginForm } from '@/components/forms/LoginForm';

export default function LoginPage() {
  return (
    <AuthSplitShell>
      <div className="mb-8 md:hidden">
        <p className="text-xs font-semibold tracking-[0.2em] text-indigo-600">
          UNIVERSITAS
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">Bienvenido</h1>
      </div>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900">Iniciar sesión</h2>
        <p className="mt-1 text-sm text-slate-500">
          Accede al Ecosistema Jurídico Inteligente
        </p>
      </div>
      <LoginForm />
    </AuthSplitShell>
  );
}
