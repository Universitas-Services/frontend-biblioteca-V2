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
  Boxes,
  FileText,
  Gavel,
  GitBranch,
  Info,
  Newspaper,
  Tag,
  Headset,
  Network,
} from 'lucide-react';
import type { Role } from '@/types/role.types';
import { ROLES } from '@/types/role.types';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export type AdminHeaderConfig = {
  title: string;
  subtitle?: string;
};

export const SHARED_NAV: NavItem[] = [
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

export const ADMIN_NAV_SECTIONS: NavSection[] = [
  {
    label: 'Administración',
    items: [
      { label: 'Usuarios', href: '/admin/usuarios', icon: Users },
      {
        label: 'Gestión Documental',
        href: '/admin/gestion-documental',
        icon: FileText,
      },
    ],
  },
  {
    label: 'Catálogo comercial',
    items: [
      {
        label: 'Productos',
        href: '/admin/catalogo/productos',
        icon: Newspaper,
      },
      { label: 'Ágora', href: '/admin/catalogo/agora', icon: GitBranch },
    ],
  },
  {
    label: 'Taxonomía',
    items: [
      { label: 'Temas', href: '/admin/taxonomia/temas', icon: Network },
      {
        label: 'Tipos de documentos',
        href: '/admin/taxonomia/tipo-documentos',
        icon: Newspaper,
      },
      {
        label: 'Tipo de normas',
        href: '/admin/taxonomia/tipo-normas',
        icon: Gavel,
      },
      {
        label: 'Categorías',
        href: '/admin/taxonomia/categorias',
        icon: Boxes,
      },
      { label: 'Etiquetas', href: '/admin/taxonomia/etiquetas', icon: Tag },
    ],
  },
  {
    label: 'Otros Servicios',
    items: [
      { label: 'Soporte', href: '/admin/soporte', icon: Headset },
      { label: 'Acerca de', href: '/admin/acerca-de', icon: Info },
      {
        label: 'Configuración',
        href: '/admin/configuracion',
        icon: Settings,
      },
    ],
  },
];

const ADMIN_NAV: NavItem[] = ADMIN_NAV_SECTIONS.flatMap(
  (section) => section.items,
);

const ADMIN_HEADER_BY_PATH: Record<string, AdminHeaderConfig> = {
  '/admin/dashboard': {
    title: 'Panel de administración',
    subtitle: 'Resumen y acceso rápido a las herramientas de administración.',
  },
  '/admin/usuarios': {
    title: 'Gestión de usuarios',
    subtitle: 'Administre los usuarios de la plataforma y sus roles asignados.',
  },
  '/admin/usuarios/nuevo': {
    title: 'Crear nuevo usuario',
    subtitle:
      'Registre los datos del nuevo usuario, genere sus credenciales de acceso y asigne el rol que desempeñará dentro de la plataforma.',
  },
  '/admin/gestion-documental': {
    title: 'Gestión documental',
    subtitle: 'Administre el acervo documental de la plataforma.',
  },
  '/admin/catalogo/productos': {
    title: 'Productos — Matriz A',
    subtitle: 'Cargue y administre los productos de formación de la Matriz A.',
  },
  '/admin/catalogo/agora': {
    title: 'Ágora — Matriz B',
    subtitle: 'Cargue y administre los artículos de Ágora de la Matriz B.',
  },
  '/admin/taxonomia/temas': {
    title: 'Temas',
    subtitle: 'Gestión de temas de la taxonomía documental.',
  },
  '/admin/taxonomia/tipo-documentos': {
    title: 'Tipos de documentos',
    subtitle: 'Catálogo de tipos de documentos.',
  },
  '/admin/taxonomia/tipo-normas': {
    title: 'Tipo de normas',
    subtitle: 'Catálogo de tipos de normas aplicables.',
  },
  '/admin/taxonomia/categorias': {
    title: 'Categorías',
    subtitle: 'Gestión de categorías de la taxonomía documental.',
  },
  '/admin/taxonomia/etiquetas': {
    title: 'Etiquetas',
    subtitle: 'Gestión de etiquetas de clasificación.',
  },
  '/admin/soporte': { title: 'Soporte' },
  '/admin/acerca-de': { title: 'Acerca de' },
  '/admin/configuracion': { title: 'Configuración' },
};

export function getAdminHeaderConfig(
  pathname: string,
): AdminHeaderConfig | null {
  return ADMIN_HEADER_BY_PATH[pathname] ?? null;
}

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
