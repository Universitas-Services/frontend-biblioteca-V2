import { Scale } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface UniversitasLogoProps {
  className?: string;
  compact?: boolean;
}

export function UniversitasLogo({ className, compact }: UniversitasLogoProps) {
  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
        <Scale className="h-7 w-7" aria-hidden />
      </div>
      {!compact && (
        <div className="text-center">
          <p className="text-lg font-semibold tracking-tight text-slate-900">
            Universitas
          </p>
          <p className="text-sm text-slate-500">
            Biblioteca Legal Inteligente
          </p>
        </div>
      )}
    </div>
  );
}
