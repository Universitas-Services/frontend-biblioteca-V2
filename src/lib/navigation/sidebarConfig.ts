import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  Files,
  CheckSquare,
  Eye,
  Settings,
  Users,
  ArrowRightLeft,
  UserCircle,
} from 'lucide-react';
import type { Role } from '@/types/role.types';
import { ROLES } from '@/types/role.types';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const SHARED_NAV: NavItem[] = [
  {
    label: 'Cambiar Área/Rol',
    href: '/select-role',
    icon: ArrowRightLeft,
  },
  {
    label: 'Mi Perfil',
    href: '/perfil',
    icon: UserCircle,
  },
];

const CURADOR_NAV: NavItem[] = [
  {
    label: 'Panel Principal',
    href: '/curador/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Mis Documentos',
    href: '/curador/documentos',
    icon: Files,
  },
];

const REVISOR_NAV: NavItem[] = [
  {
    label: 'Panel Principal',
    href: '/revisor/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Bandeja de Revisión',
    href: '/revisor/bandeja',
    icon: CheckSquare,
  },
];

const SUPERVISOR_NAV: NavItem[] = [
  {
    label: 'Auditoría Documental',
    href: '/supervisor/auditoria',
    icon: Eye,
  },
];

const ADMIN_NAV: NavItem[] = [
  {
    label: 'Configuración',
    href: '/admin/configuracion',
    icon: Settings,
  },
  {
    label: 'Usuarios',
    href: '/admin/usuarios',
    icon: Users,
  },
];

function withShared(items: NavItem[]): NavItem[] {
  return [...items, ...SHARED_NAV];
}

export const NAV_BY_ROLE: Record<Role, NavItem[]> = {
  [ROLES.CURADOR]: withShared(CURADOR_NAV),
  [ROLES.COORDINADOR_CURADURIA]: withShared(CURADOR_NAV),
  [ROLES.REVISOR]: withShared(REVISOR_NAV),
  [ROLES.SUPERVISOR_JURIDICO]: withShared(SUPERVISOR_NAV),
  [ROLES.SUPERVISOR_EDITORIAL]: withShared(SUPERVISOR_NAV),
  [ROLES.SUPERVISOR_SEO]: withShared(SUPERVISOR_NAV),
  [ROLES.ADMINISTRADOR]: withShared(ADMIN_NAV),
  [ROLES.GESTOR_IA]: withShared([]),
};
