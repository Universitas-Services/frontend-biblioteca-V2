import type { Role, User } from '@/types/role.types';
import { ROLES } from '@/types/role.types';

export type PaginatedUsers = {
  items: User[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export const MOCK_USERS: User[] = [
  {
    id: 'usr-001',
    email: 'admin@biblioteca.local',
    nombres: 'Ana',
    apellidos: 'García',
    isActivo: true,
    mustChangePassword: false,
    asignaciones: [
      { id: 'asig-1', rol: ROLES.ADMINISTRADOR, temaPrincipal: 'General' },
    ],
  },
  {
    id: 'usr-002',
    email: 'curador.laboral@biblioteca.local',
    nombres: 'Carlos',
    apellidos: 'Méndez',
    isActivo: true,
    mustChangePassword: false,
    asignaciones: [
      { id: 'asig-2', rol: ROLES.CURADOR, temaPrincipal: 'Laboral' },
    ],
  },
  {
    id: 'usr-003',
    email: 'revisor.tributario@biblioteca.local',
    nombres: 'María',
    apellidos: 'López',
    isActivo: true,
    mustChangePassword: true,
    asignaciones: [
      { id: 'asig-3', rol: ROLES.REVISOR, temaPrincipal: 'Tributario' },
    ],
  },
  {
    id: 'usr-004',
    email: 'curador.civil@biblioteca.local',
    nombres: 'Pedro',
    apellidos: 'Ramírez',
    isActivo: true,
    mustChangePassword: false,
    asignaciones: [
      { id: 'asig-4', rol: ROLES.CURADOR, temaPrincipal: 'Civil' },
      { id: 'asig-5', rol: ROLES.CURADOR, temaPrincipal: 'Mercantil' },
    ],
  },
  {
    id: 'usr-005',
    email: 'coord.curaduria@biblioteca.local',
    nombres: 'Lucía',
    apellidos: 'Fernández',
    isActivo: true,
    mustChangePassword: false,
    asignaciones: [
      {
        id: 'asig-6',
        rol: ROLES.COORDINADOR_CURADURIA,
        temaPrincipal: 'Laboral',
      },
    ],
  },
  {
    id: 'usr-006',
    email: 'supervisor.juridico@biblioteca.local',
    nombres: 'Jorge',
    apellidos: 'Silva',
    isActivo: true,
    mustChangePassword: false,
    asignaciones: [
      {
        id: 'asig-7',
        rol: ROLES.SUPERVISOR_JURIDICO,
        temaPrincipal: 'General',
      },
    ],
  },
  {
    id: 'usr-007',
    email: 'supervisor.editorial@biblioteca.local',
    nombres: 'Elena',
    apellidos: 'Vargas',
    isActivo: true,
    mustChangePassword: false,
    asignaciones: [
      {
        id: 'asig-8',
        rol: ROLES.SUPERVISOR_EDITORIAL,
        temaPrincipal: 'General',
      },
    ],
  },
  {
    id: 'usr-008',
    email: 'supervisor.seo@biblioteca.local',
    nombres: 'Diego',
    apellidos: 'Navarro',
    isActivo: false,
    mustChangePassword: false,
    asignaciones: [
      { id: 'asig-9', rol: ROLES.SUPERVISOR_SEO, temaPrincipal: 'General' },
    ],
  },
  {
    id: 'usr-009',
    email: 'revisor.penal@biblioteca.local',
    nombres: 'Sofía',
    apellidos: 'Herrera',
    isActivo: true,
    mustChangePassword: false,
    asignaciones: [
      { id: 'asig-10', rol: ROLES.REVISOR, temaPrincipal: 'Penal' },
      { id: 'asig-11', rol: ROLES.REVISOR, temaPrincipal: 'Procesal' },
    ],
  },
  {
    id: 'usr-010',
    email: 'gestor.ia@biblioteca.local',
    nombres: 'Andrés',
    apellidos: 'Castillo',
    isActivo: true,
    mustChangePassword: false,
    asignaciones: [
      { id: 'asig-12', rol: ROLES.GESTOR_IA, temaPrincipal: 'IA' },
    ],
  },
  {
    id: 'usr-011',
    email: 'curador.admin@biblioteca.local',
    nombres: 'Valentina',
    apellidos: 'Rojas',
    isActivo: true,
    mustChangePassword: false,
    asignaciones: [
      {
        id: 'asig-13',
        rol: ROLES.CURADOR,
        temaPrincipal: 'Administrativo',
      },
    ],
  },
  {
    id: 'usr-012',
    email: 'multi.rol@biblioteca.local',
    nombres: 'Ricardo',
    apellidos: 'Peña',
    isActivo: true,
    mustChangePassword: false,
    asignaciones: [
      { id: 'asig-14', rol: ROLES.CURADOR, temaPrincipal: 'Laboral' },
      { id: 'asig-15', rol: ROLES.REVISOR, temaPrincipal: 'Laboral' },
    ],
  },
];

export function paginateUsers(
  users: User[],
  options: {
    role?: string;
    page?: number;
    limit?: number;
  },
): PaginatedUsers {
  const role = options.role && options.role !== 'TODOS' ? options.role : 'TODOS';
  const limit = Math.max(1, options.limit ?? 10);
  const requestedPage = Math.max(1, options.page ?? 1);

  const filtered =
    role === 'TODOS'
      ? users
      : users.filter((user) =>
          user.asignaciones.some((a) => a.rol === (role as Role)),
        );

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(requestedPage, totalPages);
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return { items, total, page, limit, totalPages };
}

export type MockTema = {
  id: string;
  nombre: string;
};

export const MOCK_TEMAS: MockTema[] = [
  { id: 'tema-laboral', nombre: 'Laboral' },
  { id: 'tema-tributario', nombre: 'Tributario' },
  { id: 'tema-civil', nombre: 'Civil' },
  { id: 'tema-mercantil', nombre: 'Mercantil' },
  { id: 'tema-penal', nombre: 'Penal' },
  { id: 'tema-procesal', nombre: 'Procesal' },
  { id: 'tema-administrativo', nombre: 'Administrativo' },
  { id: 'tema-urbanistico', nombre: 'Derecho Urbanístico' },
];
