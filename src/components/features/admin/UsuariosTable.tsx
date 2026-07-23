'use client';

import { useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { PaginatedUsers } from '@/lib/mocks/usuarios';
import { ROLE_LABELS } from '@/lib/navigation/roleLabels';
import { ROLES, type User } from '@/types/role.types';

const ROLE_FILTER_OPTIONS = [
  { value: 'TODOS', label: 'Todos los roles' },
  ...Object.values(ROLES).map((role) => ({
    value: role,
    label: ROLE_LABELS[role],
  })),
];

function formatRoles(user: User): string {
  if (user.asignaciones.length === 0) return '—';
  const unique = Array.from(
    new Set(user.asignaciones.map((a) => ROLE_LABELS[a.rol] ?? a.rol)),
  );
  return unique.join(', ');
}

function formatTemasPrincipales(user: User): string {
  const temas = user.asignaciones
    .filter(
      (a) => a.rol === ROLES.CURADOR || a.rol === ROLES.REVISOR,
    )
    .map((a) => a.temaPrincipal)
    .filter(Boolean);

  const unique = Array.from(new Set(temas));
  return unique.length > 0 ? unique.join(', ') : '—';
}

type UsuariosTableProps = {
  data: PaginatedUsers;
};

export function UsuariosTable({ data }: UsuariosTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentRole = searchParams.get('role') || 'TODOS';
  const currentPage = data.page;

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams],
  );

  const handleRoleChange = (role: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (role !== 'TODOS') {
      params.set('role', role);
    } else {
      params.delete('role');
    }
    params.set('page', '1');
    router.push(`${pathname}?${params.toString()}`);
  };

  const handlePageChange = (newPage: number) => {
    router.push(`${pathname}?${createQueryString('page', String(newPage))}`);
  };

  return (
    <div className="p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <p className="text-sm text-muted-foreground">
            {data.total} usuario{data.total === 1 ? '' : 's'} registrado
            {data.total === 1 ? '' : 's'}
          </p>
          <div className="w-[180px]">
            <Select value={currentRole} onValueChange={handleRoleChange}>
              <SelectTrigger aria-label="Filtrar por rol">
                <SelectValue placeholder="Filtrar por rol" />
              </SelectTrigger>
              <SelectContent>
                {ROLE_FILTER_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button
          asChild
          className="bg-primary text-primary-foreground hover:bg-[var(--brand-button-hover)]"
        >
          <Link href="/admin/usuarios/nuevo">Crear usuario</Link>
        </Button>
      </div>

      {data.items.length === 0 ? (
        <p className="rounded-md border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
          No hay usuarios registrados con estos filtros.
        </p>
      ) : (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-md border border-border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead>Nombre</TableHead>
                  <TableHead>Correo</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead>Tema principal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.items.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">
                      {user.nombres} {user.apellidos}
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{formatRoles(user)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatTemasPrincipales(user)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {data.totalPages > 1 ? (
            <div className="flex items-center justify-end space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
              >
                Anterior
              </Button>
              <div className="text-sm text-muted-foreground">
                Página {currentPage} de {data.totalPages}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= data.totalPages}
              >
                Siguiente
              </Button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
