'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Briefcase } from 'lucide-react';
import type { AsignacionFuncional } from '@/types/role.types';
import { selectRoleAction } from '@/lib/actions/authActions';
import {
  formatAsignacionLabel,
  ROLE_LABELS,
} from '@/lib/navigation/roleLabels';
import { Button } from '@/components/ui/button';

interface SelectRoleCardsProps {
  asignaciones: AsignacionFuncional[];
}

export function SelectRoleCards({ asignaciones }: SelectRoleCardsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleSelect = (asignacionId: string) => {
    setServerError(null);
    setSelectedId(asignacionId);
    startTransition(async () => {
      const result = await selectRoleAction(asignacionId);
      if (!result.success) {
        setServerError(result.error);
        setSelectedId(null);
        return;
      }
      router.push(result.redirectTo ?? '/');
      router.refresh();
    });
  };

  if (asignaciones.length === 0) {
    return (
      <p className="rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-800">
        No tienes asignaciones funcionales activas. Contacta al administrador.
      </p>
    );
  }

  return (
    <div className="flex w-full flex-col gap-3">
      {asignaciones.map((asignacion) => {
        const loading = isPending && selectedId === asignacion.id;
        return (
          <button
            key={asignacion.id}
            type="button"
            disabled={isPending}
            onClick={() => handleSelect(asignacion.id)}
            className="flex w-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50/40 disabled:opacity-60"
          >
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
              <Briefcase className="h-5 w-5" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-slate-900">
                {loading
                  ? 'Activando…'
                  : formatAsignacionLabel(
                      asignacion.rol,
                      asignacion.temaPrincipal,
                    )}
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                {ROLE_LABELS[asignacion.rol]} · {asignacion.temaPrincipal}
              </span>
            </span>
          </button>
        );
      })}

      {serverError && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {serverError}
        </p>
      )}

      <Button
        type="button"
        variant="ghost"
        className="mt-2"
        disabled={isPending}
        onClick={() => router.push('/perfil')}
      >
        Ir a mi perfil
      </Button>
    </div>
  );
}
