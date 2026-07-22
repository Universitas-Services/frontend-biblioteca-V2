export const ROLES = {
  CURADOR: 'curador',
  COORDINADOR_CURADURIA: 'coordinador_curaduria',
  REVISOR: 'revisor',
  SUPERVISOR_JURIDICO: 'supervisor_juridico',
  SUPERVISOR_EDITORIAL: 'supervisor_editorial',
  SUPERVISOR_SEO: 'supervisor_seo',
  ADMINISTRADOR: 'administrador',
  GESTOR_IA: 'gestor_ia',
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];

export interface AsignacionFuncional {
  id: string;
  rol: Role;
  temaPrincipal: string;
}

export interface User {
  id: string;
  email: string;
  nombres: string;
  apellidos: string;
  isActivo: boolean;
  mustChangePassword: boolean;
  asignaciones: AsignacionFuncional[]; // El llavero de permisos

  // Propiedades dinámicas inyectadas por el AccessToken definitivo tras seleccionar el rol
  rolActivo?: Role;
  temaActivo?: string;
}
