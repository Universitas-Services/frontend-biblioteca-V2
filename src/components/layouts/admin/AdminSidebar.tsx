'use client';

import { Landmark, LogOut, Menu, Scale } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { logoutAction } from '@/lib/actions/authActions';
import {
  ADMIN_NAV_SECTIONS,
  SHARED_NAV,
} from '@/lib/navigation/sidebarConfig';
import { ROLE_LABELS } from '@/lib/navigation/roleLabels';
import { ROLES } from '@/types/role.types';
import { Avatar } from '@/components/ui/avatar';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils/cn';

export type AdminSidebarUser = {
  nombres: string;
  apellidos: string;
  email?: string;
};

const iconBtn =
  'group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:w-10! group-data-[collapsible=icon]:min-w-10! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0!';

const iconMenu = 'group-data-[collapsible=icon]:items-center';

const navLinkClass =
  'flex w-full items-center gap-2 text-inherit no-underline outline-none [&_svg]:text-current';

const menuButtonClass =
  'h-10 w-full text-white/90 hover:bg-white/10 hover:text-white data-[active=true]:bg-white/15 data-[active=true]:text-white';

function isNavActive(pathname: string, href: string) {
  if (href === '/admin/usuarios') {
    return pathname === '/admin/usuarios';
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

interface AdminSidebarProps {
  user: AdminSidebarUser;
}

export function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();
  const displayName =
    `${user.nombres} ${user.apellidos}`.trim() || user.email || 'Admin';
  const roleLabel = ROLE_LABELS[ROLES.ADMINISTRADOR];
  const footerLinks = SHARED_NAV.filter((item) => item.href !== '/perfil');

  return (
    <Sidebar
      collapsible="icon"
      className={cn(
        'border-[var(--brand-button)]',
        '[&_[data-slot=sidebar-inner]]:bg-[var(--brand-sidebar)]',
        '[&_[data-slot=sidebar-inner]]:text-white',
      )}
    >
      <SidebarHeader
        className={cn(
          'px-4 py-4',
          'group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2',
        )}
      >
        <div className="flex w-full min-w-0 items-center justify-between gap-2 group-data-[collapsible=icon]:hidden">
          <SidebarTrigger
            className="h-9 w-9 shrink-0 border-transparent bg-transparent text-white hover:bg-white/10 hover:text-white"
            aria-label="Expandir o contraer menú"
          >
            <Menu className="h-5 w-5" />
          </SidebarTrigger>
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
              <Scale className="h-5 w-5" aria-hidden />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                Universitas
              </p>
              <p className="truncate text-[10px] text-white/70">Legal</p>
            </div>
          </div>
        </div>

        <div className="hidden w-full flex-col items-center gap-2 group-data-[collapsible=icon]:flex">
          <SidebarTrigger
            className={cn(
              'h-9 w-9 shrink-0 border-transparent bg-transparent text-white hover:bg-white/10 hover:text-white',
              iconBtn,
            )}
            aria-label="Expandir o contraer menú"
          >
            <Menu className="h-5 w-5" />
          </SidebarTrigger>
          <Landmark className="h-7 w-7 shrink-0 text-white" strokeWidth={1.5} />
        </div>
      </SidebarHeader>

      <SidebarContent
        className={cn(
          'px-2',
          'group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-0',
        )}
      >
        {ADMIN_NAV_SECTIONS.map((section, index) => (
          <SidebarGroup
            key={section.label}
            className="w-full group-data-[collapsible=icon]:w-auto"
          >
            <SidebarGroupLabel className="text-[10px] font-semibold tracking-wider text-white/55 uppercase group-data-[collapsible=icon]:sr-only">
              {section.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className={cn('gap-0.5', iconMenu)}>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = isNavActive(pathname, item.href);
                  return (
                    <SidebarMenuItem key={item.href} className={iconMenu}>
                      <SidebarMenuButton
                        asChild
                        isActive={active}
                        tooltip={item.label}
                        className={cn(menuButtonClass, iconBtn)}
                      >
                        <Link href={item.href} className={navLinkClass}>
                          <Icon
                            className="h-4 w-4 shrink-0"
                            strokeWidth={1.5}
                          />
                          <span className="group-data-[collapsible=icon]:hidden">
                            {item.label}
                          </span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
            {index < ADMIN_NAV_SECTIONS.length - 1 ? (
              <SidebarSeparator className="my-2 bg-white/15 group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:w-8" />
            ) : null}
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter
        className={cn(
          'p-4',
          'group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:p-2',
        )}
      >
        <SidebarMenu className={iconMenu}>
          {footerLinks.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <SidebarMenuItem key={item.href} className={iconMenu}>
                <SidebarMenuButton
                  asChild
                  isActive={active}
                  tooltip={item.label}
                  className={cn(
                    'h-10 w-full text-white/80 hover:bg-white/10 hover:text-white data-[active=true]:bg-white/15',
                    iconBtn,
                  )}
                >
                  <Link href={item.href} className={navLinkClass}>
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span className="group-data-[collapsible=icon]:hidden">
                      {item.label}
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}

          <SidebarMenuItem className={iconMenu}>
            <SidebarMenuButton
              asChild
              tooltip={`Ver perfil — ${displayName}`}
              className={cn(
                'h-auto w-full py-2 hover:bg-white/10',
                pathname === '/perfil' && 'bg-white/15',
                iconBtn,
              )}
            >
              <Link href="/perfil" className={navLinkClass}>
                <Avatar
                  className="h-9 w-9 shrink-0 border border-white/20 bg-white/15 text-white"
                  fallback={displayName}
                  size="sm"
                />
                <div className="flex min-w-0 flex-col group-data-[collapsible=icon]:hidden">
                  <span className="truncate text-sm font-medium text-white">
                    {displayName}
                  </span>
                  <span className="text-[10px] font-bold tracking-widest text-white/55 uppercase">
                    {roleLabel}
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem className={iconMenu}>
            <form action={logoutAction} className="flex w-full justify-center">
              <SidebarMenuButton
                type="submit"
                tooltip="Cerrar sesión"
                className={cn(
                  'w-full text-white/70 hover:bg-white/10 hover:text-white',
                  iconBtn,
                )}
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span className="group-data-[collapsible=icon]:hidden">
                  Cerrar sesión
                </span>
              </SidebarMenuButton>
            </form>
          </SidebarMenuItem>
        </SidebarMenu>
        <p className="mt-3 text-[9px] leading-snug text-white/45 group-data-[collapsible=icon]:hidden">
          Copyright © 2023 Universitas Services | GESTOR CONTRATACIONES
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}