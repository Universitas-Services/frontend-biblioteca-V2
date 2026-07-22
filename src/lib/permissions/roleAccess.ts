import { Role, ROLES } from '@/types/role.types';

export function isAdministrador(rolActivo?: Role): boolean {
  return rolActivo === ROLES.ADMINISTRADOR;
}

export function canEditDocument(rolActivo?: Role): boolean {
  return rolActivo === ROLES.CURADOR || rolActivo === ROLES.COORDINADOR_CURADURIA || rolActivo === ROLES.REVISOR;
}

export function canApproveDocument(rolActivo?: Role): boolean {
  return rolActivo === ROLES.REVISOR;
}

export function canAuditDocuments(rolActivo?: Role): boolean {
  return rolActivo === ROLES.SUPERVISOR_JURIDICO ||
         rolActivo === ROLES.SUPERVISOR_EDITORIAL ||
         rolActivo === ROLES.SUPERVISOR_SEO ||
         rolActivo === ROLES.ADMINISTRADOR;
}

export const ROLE_HOME_ROUTES: Record<Role, string> = {
  'curador': '/curador/dashboard',
  'coordinador_curaduria': '/coordinador/dashboard',
  'revisor': '/revisor/dashboard',
  'supervisor_juridico': '/supervisor/dashboard',
  'supervisor_editorial': '/supervisor/dashboard',
  'supervisor_seo': '/supervisor/dashboard',
  'administrador': '/admin/dashboard',
  'gestor_ia': '/ia/dashboard',
};
