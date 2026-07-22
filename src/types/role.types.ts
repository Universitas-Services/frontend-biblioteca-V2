export const ROLES = {
  CURADOR: 'CURADOR',
  COORDINADOR_CURADURIA: 'COORDINADOR_CURADURIA',
  REVISOR: 'REVISOR',
  SUPERVISOR_JURIDICO: 'SUPERVISOR_JURIDICO',
  SUPERVISOR_EDITORIAL: 'SUPERVISOR_EDITORIAL',
  SUPERVISOR_SEO: 'SUPERVISOR_SEO',
  ADMINISTRADOR: 'ADMINISTRADOR',
  GESTOR_IA: 'GESTOR_IA',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export interface AsignacionFuncional {
  id?: string;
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
  asignaciones: AsignacionFuncional[];

  /** Sombrero activo elegido en /select-role (solo UI) */
  rolActivo?: Role;
  temaActivo?: string;
}

export interface AuthTokensResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    nombres: string;
    apellidos: string;
    mustChangePassword: boolean;
    isActivo?: boolean;
    asignaciones: AsignacionFuncional[];
  };
}

export interface ActiveAsignacion {
  rol: Role;
  temaPrincipal: string;
  id?: string;
}
