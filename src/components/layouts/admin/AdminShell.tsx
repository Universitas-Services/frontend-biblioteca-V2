'use client';

import type { CSSProperties, ReactNode } from 'react';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AdminHeader } from '@/components/layouts/admin/AdminHeader';
import {
  AdminSidebar,
  type AdminSidebarUser,
} from '@/components/layouts/admin/AdminSidebar';

const adminSidebarTheme = {
  '--sidebar-width': '16rem',
  '--sidebar-width-icon': '4rem',
  '--sidebar': '#001D3D',
  '--sidebar-foreground': '#ffffff',
  '--sidebar-primary': '#003D6F',
  '--sidebar-primary-foreground': '#ffffff',
  '--sidebar-accent': 'rgba(255, 255, 255, 0.12)',
  '--sidebar-accent-foreground': '#ffffff',
  '--sidebar-border': '#003D6F',
  '--sidebar-ring': '#E38806',
} as CSSProperties;

export type AdminShellUser = AdminSidebarUser;

type AdminShellProps = {
  user: AdminShellUser;
  children: ReactNode;
};

export function AdminShell({ user, children }: AdminShellProps) {
  return (
    <TooltipProvider delayDuration={0}>
      <SidebarProvider style={adminSidebarTheme}>
        <div className="flex min-h-screen w-full bg-background">
          <AdminSidebar user={user} />
          <SidebarInset className="flex flex-1 flex-col overflow-hidden bg-card">
            <AdminHeader />
            <div className="flex-1 overflow-y-auto">{children}</div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}
