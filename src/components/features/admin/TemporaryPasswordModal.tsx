'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Copy, RefreshCw } from 'lucide-react';
import { regeneratePasswordAction } from '@/lib/actions/usuarioActions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

type TemporaryPasswordModalProps = {
  open: boolean;
  userId: string;
  temporaryPassword: string;
  onPasswordChange: (password: string) => void;
  onOpenChange: (open: boolean) => void;
};

export function TemporaryPasswordModal({
  open,
  userId,
  temporaryPassword,
  onPasswordChange,
  onOpenChange,
}: TemporaryPasswordModalProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(temporaryPassword);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('No se pudo copiar al portapapeles.');
    }
  };

  const handleRegenerate = () => {
    const confirmed = window.confirm(
      '¿Regenerar la contraseña temporal? La anterior dejará de ser válida y el usuario deberá cambiarla en el próximo inicio de sesión.',
    );
    if (!confirmed) return;

    setError(null);
    startTransition(async () => {
      const result = await regeneratePasswordAction(userId);
      if (!result.success) {
        setError(result.error);
        return;
      }
      onPasswordChange(result.data.temporaryPassword);
      setCopied(false);
    });
  };

  const handleClose = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      router.push('/admin/usuarios');
      router.refresh();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="border-border bg-card text-foreground focus-visible:ring-ring">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            Contraseña temporal generada
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Guarde esta contraseña ahora. Por seguridad no se volverá a mostrar.
            El usuario deberá cambiarla en su primer inicio de sesión.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <Input
            readOnly
            value={temporaryPassword}
            className="h-11 border-border bg-muted/40 font-mono text-sm"
            aria-label="Contraseña temporal"
          />
          {error ? (
            <p className="text-sm text-destructive">{error}</p>
          ) : null}
        </div>

        <DialogFooter className="gap-2 sm:justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={handleRegenerate}
            disabled={isPending}
            className="border-border"
          >
            <RefreshCw className="h-4 w-4" />
            {isPending ? 'Regenerando…' : 'Regenerar'}
          </Button>
          <div className="flex flex-col-reverse gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleClose(false)}
              className="border-border"
            >
              Ir al listado
            </Button>
            <Button
              type="button"
              onClick={handleCopy}
              className="bg-primary text-primary-foreground hover:bg-[var(--brand-button-hover)]"
            >
              <Copy className="h-4 w-4" />
              {copied ? 'Copiado' : 'Copiar'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
