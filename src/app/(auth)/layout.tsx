import type { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="h-dvh max-h-dvh w-full max-w-[100vw] overflow-hidden">
      {children}
    </div>
  );
}
