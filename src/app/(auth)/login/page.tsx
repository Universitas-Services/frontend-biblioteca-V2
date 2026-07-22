import { UniversitasLogo } from '@/components/ui/universitas-logo';
import { LoginForm } from '@/components/forms/LoginForm';

export default function LoginPage() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <UniversitasLogo className="mb-8" />
      <div className="mb-6 text-center">
        <h1 className="text-xl font-semibold text-slate-900">Iniciar sesión</h1>
        <p className="mt-1 text-sm text-slate-500">
          Accede al Ecosistema Jurídico Inteligente
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
