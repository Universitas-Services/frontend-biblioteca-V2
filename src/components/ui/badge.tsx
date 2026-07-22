import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';
import type { DocumentoEstado } from '@/types/documento.types';
import { DOCUMENTO_ESTADOS } from '@/types/documento.types';

const ESTADO_STYLES: Record<DocumentoEstado, string> = {
  [DOCUMENTO_ESTADOS.BORRADOR]: 'bg-slate-100 text-slate-700',
  [DOCUMENTO_ESTADOS.EN_REVISION]: 'bg-amber-100 text-amber-800',
  [DOCUMENTO_ESTADOS.PUBLICADO]: 'bg-emerald-100 text-emerald-800',
  [DOCUMENTO_ESTADOS.RECHAZADO]: 'bg-red-100 text-red-800',
};

const ESTADO_LABELS: Record<DocumentoEstado, string> = {
  [DOCUMENTO_ESTADOS.BORRADOR]: 'Borrador',
  [DOCUMENTO_ESTADOS.EN_REVISION]: 'En revisión',
  [DOCUMENTO_ESTADOS.PUBLICADO]: 'Publicado',
  [DOCUMENTO_ESTADOS.RECHAZADO]: 'Rechazado',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  estado?: DocumentoEstado;
  variant?: 'default' | 'indigo' | 'slate';
}

export function Badge({
  className,
  estado,
  variant = 'default',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        estado
          ? ESTADO_STYLES[estado]
          : variant === 'indigo'
            ? 'bg-indigo-100 text-indigo-800'
            : variant === 'slate'
              ? 'bg-slate-100 text-slate-700'
              : 'bg-indigo-100 text-indigo-800',
        className,
      )}
      {...props}
    >
      {estado ? (children ?? ESTADO_LABELS[estado]) : children}
    </span>
  );
}
