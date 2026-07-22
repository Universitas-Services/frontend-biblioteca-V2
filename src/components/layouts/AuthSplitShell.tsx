import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

interface AuthSplitShellProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

function DepthSphere({
  className,
  size,
}: {
  className?: string;
  size: number;
}) {
  return (
    <div
      aria-hidden
      className={cn('absolute rounded-full', className)}
      style={{
        width: size,
        height: size,
        background:
          'radial-gradient(circle at 32% 28%, #a5b4fc 0%, #6366f1 42%, #312e81 100%)',
        boxShadow:
          '0 24px 48px rgba(15, 23, 42, 0.35), inset 0 -10px 24px rgba(30, 27, 75, 0.45)',
      }}
    />
  );
}

export function AuthSplitShell({
  children,
  title = 'BIENVENIDO',
  subtitle = 'Ecosistema Jurídico Inteligente Universitas',
  className,
}: AuthSplitShellProps) {
  return (
    <div
      className={cn(
        'fixed inset-0 grid overflow-hidden md:grid-cols-2',
        className,
      )}
    >
      <aside className="relative hidden h-full overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-600 to-indigo-900 p-10 text-white lg:p-14 md:flex md:flex-col md:justify-between">
        <DepthSphere className="-left-16 top-16 opacity-90" size={260} />
        <DepthSphere className="bottom-8 left-16 opacity-80" size={140} />
        <DepthSphere className="bottom-24 left-[42%] opacity-70" size={88} />
        <DepthSphere className="-right-10 -top-10 opacity-50" size={200} />
        <DepthSphere className="right-20 bottom-[32%] opacity-40" size={56} />

        <div className="relative z-10 space-y-4">
          <p className="text-xs font-semibold tracking-[0.2em] text-indigo-200">
            UNIVERSITAS
          </p>
          <h1 className="text-4xl font-bold tracking-tight xl:text-5xl">
            {title}
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-indigo-100 xl:text-base">
            {subtitle}
          </p>
          <p className="max-w-md text-sm leading-relaxed text-indigo-200/90">
            Acceso exclusivo para personal interno del Ecosistema Jurídico.
            Gestiona curaduría, revisión y supervisión desde un solo lugar.
          </p>
        </div>

        <p className="relative z-10 text-xs text-indigo-200/80">
          Biblioteca Legal Inteligente
        </p>
      </aside>

      <div className="relative flex h-full max-w-full flex-col justify-center overflow-hidden bg-slate-50 px-6 sm:px-12 lg:px-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full opacity-50"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, #a5b4fc 0%, #4f46e5 55%, #312e81 100%)',
            boxShadow: '0 20px 40px rgba(49, 46, 129, 0.35)',
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-md shrink-0">
          {children}
        </div>
      </div>
    </div>
  );
}
