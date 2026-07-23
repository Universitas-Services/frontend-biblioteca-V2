import type { Role } from '@/types/role.types';
import { ROLES } from '@/types/role.types';

/** Alias del contrato Nest — mismos strings MAYÚSCULAS que `Role`. */
export type RolUsuario = Role;

export const ROL_USUARIO_VALUES = Object.values(ROLES) as [
  RolUsuario,
  ...RolUsuario[],
];

export interface AsignacionUsuario {
  id: string;
  rol: RolUsuario;
  temaPrincipal: string;
}

export interface UsuarioInterno {
  id: string;
  email: string;
  nombres: string;
  apellidos: string;
  isActivo: boolean;
  mustChangePassword: boolean;
  asignaciones: AsignacionUsuario[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserInput {
  email: string;
  nombres: string;
  apellidos: string;
  asignaciones: Array<{
    rol: RolUsuario;
    temaPrincipal: string;
  }>;
}

export interface UpdateUserInput {
  nombres?: string;
  apellidos?: string;
  isActivo?: boolean;
}

export interface CreateOrRegeneratePasswordResponse {
  user: UsuarioInterno;
  temporaryPassword: string;
}
