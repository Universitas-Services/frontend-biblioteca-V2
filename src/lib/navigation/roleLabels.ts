import type { Role } from '@/types/role.types';
import { ROLES } from '@/types/role.types';

export const ROLE_LABELS: Record<Role, string> = {
  [ROLES.CURADOR]: 'Curador',
  [ROLES.COORDINADOR_CURADURIA]: 'Coordinador de Curaduría',
  [ROLES.REVISOR]: 'Revisor',
  [ROLES.SUPERVISOR_JURIDICO]: 'Supervisor Jurídico',
  [ROLES.SUPERVISOR_EDITORIAL]: 'Supervisor Editorial',
  [ROLES.SUPERVISOR_SEO]: 'Supervisor SEO',
  [ROLES.ADMINISTRADOR]: 'Administrador',
  [ROLES.GESTOR_IA]: 'Gestor IA',
};

export function formatAsignacionLabel(rol: Role, temaPrincipal: string): string {
  return `Entrar como ${ROLE_LABELS[rol]} de ${temaPrincipal}`;
}
