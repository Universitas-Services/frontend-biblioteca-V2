import { Role, ROLES } from '@/types/role.types';

export function isAdministrador(rolActivo?: Role): boolean {
  return rolActivo === ROLES.ADMINISTRADOR;
}

export function canEditDocument(rolActivo?: Role): boolean {
  return (
    rolActivo === ROLES.CURADOR ||
    rolActivo === ROLES.COORDINADOR_CURADURIA ||
    rolActivo === ROLES.REVISOR
  );
}

export function canApproveDocument(rolActivo?: Role): boolean {
  return rolActivo === ROLES.REVISOR;
}

export function canAuditDocuments(rolActivo?: Role): boolean {
  return (
    rolActivo === ROLES.SUPERVISOR_JURIDICO ||
    rolActivo === ROLES.SUPERVISOR_EDITORIAL ||
    rolActivo === ROLES.SUPERVISOR_SEO ||
    rolActivo === ROLES.ADMINISTRADOR
  );
}

export const ROLE_HOME_ROUTES: Record<Role, string> = {
  [ROLES.CURADOR]: '/curador/dashboard',
  [ROLES.COORDINADOR_CURADURIA]: '/coordinador/dashboard',
  [ROLES.REVISOR]: '/revisor/dashboard',
  [ROLES.SUPERVISOR_JURIDICO]: '/supervisor/dashboard',
  [ROLES.SUPERVISOR_EDITORIAL]: '/supervisor/dashboard',
  [ROLES.SUPERVISOR_SEO]: '/supervisor/dashboard',
  [ROLES.ADMINISTRADOR]: '/admin/dashboard',
  [ROLES.GESTOR_IA]: '/ia/dashboard',
};
