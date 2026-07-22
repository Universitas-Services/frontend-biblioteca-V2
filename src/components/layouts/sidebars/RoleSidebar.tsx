'use client';

import Link from 'next/link';
import type { Role } from '@/types/role.types';
import { ROLES } from '@/types/role.types';
import { NAV_BY_ROLE } from '@/lib/navigation/sidebarConfig';
import { useUiStore } from '@/stores/uiStore';
import { cn } from '@/lib/utils/cn';

const SIDEBAR_TITLES: Record<Role, string> = {
  [ROLES.CURADOR]: 'Curaduría',
  [ROLES.COORDINADOR_CURADURIA]: 'Curaduría',
  [ROLES.REVISOR]: 'Revisión',
  [ROLES.SUPERVISOR_JURIDICO]: 'Supervisión',
  [ROLES.SUPERVISOR_EDITORIAL]: 'Supervisión',
  [ROLES.SUPERVISOR_SEO]: 'Supervisión',
  [ROLES.ADMINISTRADOR]: 'Administración',
  [ROLES.GESTOR_IA]: 'Gestión IA',
};

interface RoleSidebarProps {
  rolActivo: Role;
}

export function RoleSidebar({ rolActivo }: RoleSidebarProps) {
  const sidebarOpen = useUiStore((state) => state.sidebarOpen);
  const setSidebar = useUiStore((state) => state.setSidebar);
  const items = NAV_BY_ROLE[rolActivo];
  const title = SIDEBAR_TITLES[rolActivo] ?? 'Navegación';

  return (
    <>
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-900/40 md:hidden"
          aria-label="Cerrar menú lateral"
          onClick={() => setSidebar(false)}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-60 shrink-0 flex-col border-r border-slate-200 bg-white transition-transform duration-200 md:static md:z-auto',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:hidden',
        )}
      >
        <div className="flex h-14 items-center border-b border-slate-200 px-4">
          <p className="text-sm font-semibold text-slate-900">{title}</p>
        </div>
        <nav className="flex flex-col gap-1 p-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  if (window.matchMedia('(max-width: 767px)').matches) {
                    setSidebar(false);
                  }
                }}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
