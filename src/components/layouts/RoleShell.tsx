'use client';

import type { ReactNode } from 'react';
import { Menu } from 'lucide-react';
import { useUiStore } from '@/stores/uiStore';
import { useMobile } from '@/lib/hooks/useMobile';

interface TopbarProps {
  temaActivo?: string;
  userName: string;
}

function Topbar({ temaActivo, userName }: TopbarProps) {
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);

  return (
    <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100"
          aria-label="Abrir o cerrar menú lateral"
        >
          <Menu className="h-5 w-5" />
        </button>
        <p className="text-sm text-slate-600">
          Tema Activo:{' '}
          <span className="font-medium text-slate-900">
            {temaActivo ?? '—'}
          </span>
        </p>
      </div>
      <p className="text-sm font-medium text-slate-800">{userName}</p>
    </header>
  );
}

interface RoleShellProps {
  temaActivo?: string;
  userName: string;
  sidebar: ReactNode;
  children: ReactNode;
}

export function RoleShell({
  temaActivo,
  userName,
  sidebar,
  children,
}: RoleShellProps) {
  useMobile();

  return (
    <div className="flex min-h-screen bg-slate-50">
      {sidebar}
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar temaActivo={temaActivo} userName={userName} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
