'use client';

import { Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { getAdminHeaderConfig } from '@/lib/navigation/sidebarConfig';
import { SidebarTrigger } from '@/components/ui/sidebar';

export function AdminHeader() {
  const pathname = usePathname();
  const config = getAdminHeaderConfig(pathname);

  return (
    <header className="border-b border-border bg-card px-4 py-4 sm:px-8 sm:py-6">
      <div className="flex items-start gap-3">
        <SidebarTrigger
          className="mt-1 h-9 w-9 shrink-0 text-foreground hover:bg-muted md:hidden"
          aria-label="Abrir menú"
        >
          <Menu className="h-5 w-5" />
        </SidebarTrigger>
        {config ? (
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-foreground">{config.title}</h1>
            {config.subtitle ? (
              <p className="mt-2 max-w-3xl text-sm text-muted-foreground italic">
                {config.subtitle}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}
