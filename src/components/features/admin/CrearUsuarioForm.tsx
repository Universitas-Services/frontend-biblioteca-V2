'use client';

import { useMemo, useState, useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { createUsuarioAction } from '@/lib/actions/usuarioActions';
import type { MockTema } from '@/lib/mocks/usuarios';
import { ROLE_LABELS } from '@/lib/navigation/roleLabels';
import {
  createUsuarioFormSchema,
  requiresTemaPrincipal,
  type CreateUsuarioFormValues,
} from '@/lib/schemas/usuario.schemas';
import { ROLES, type Role } from '@/types/role.types';
import { TemporaryPasswordModal } from '@/components/features/admin/TemporaryPasswordModal';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const ROLE_OPTIONS = Object.values(ROLES).map((rol) => ({
  value: rol,
  label: ROLE_LABELS[rol],
}));

type CrearUsuarioFormProps = {
  temas: MockTema[];
};

export function CrearUsuarioForm({ temas }: CrearUsuarioFormProps) {
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [createdUserId, setCreatedUserId] = useState<string | null>(null);
  const [temporaryPassword, setTemporaryPassword] = useState('');

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CreateUsuarioFormValues>({
    resolver: zodResolver(createUsuarioFormSchema),
    defaultValues: {
      nombres: '',
      apellidos: '',
      email: '',
      temasPrincipales: [],
    },
  });

  const rol = watch('rol');
  const temasPrincipales = watch('temasPrincipales') ?? [];
  const showTemas = requiresTemaPrincipal(rol ?? '');

  const allTemasSelected = useMemo(
    () =>
      temas.length > 0 &&
      temas.every((tema) => temasPrincipales.includes(tema.nombre)),
    [temas, temasPrincipales],
  );

  const toggleTema = (nombre: string, checked: boolean) => {
    const next = checked
      ? Array.from(new Set([...temasPrincipales, nombre]))
      : temasPrincipales.filter((t) => t !== nombre);
    setValue('temasPrincipales', next, { shouldValidate: true });
  };

  const toggleTodosTemas = (checked: boolean) => {
    setValue(
      'temasPrincipales',
      checked ? temas.map((t) => t.nombre) : [],
      { shouldValidate: true },
    );
  };

  const onSubmit = handleSubmit((values) => {
    setServerError(null);
    startTransition(async () => {
      const result = await createUsuarioAction(values);
      if (!result.success) {
        setServerError(result.error);
        return;
      }
      setCreatedUserId(result.data.user.id);
      setTemporaryPassword(result.data.temporaryPassword);
      setModalOpen(true);
      reset({
        nombres: '',
        apellidos: '',
        email: '',
        temasPrincipales: [],
      });
    });
  });

  return (
    <>
      <form
        onSubmit={onSubmit}
        className="mx-auto max-w-3xl space-y-8 p-8"
        noValidate
      >
        <div className="space-y-6 border-b border-border pb-8">
          <p className="text-sm text-muted-foreground italic">
            La contraseña temporal se generará automáticamente al guardar. No
            debe enviarse desde el formulario.
          </p>

          <div className="space-y-2">
            <Label
              htmlFor="nombres"
              className="text-sm font-bold text-foreground"
            >
              Nombre del usuario
            </Label>
            <p className="text-xs text-muted-foreground italic">
              Ejemplo: Pedro José
            </p>
            <Input
              id="nombres"
              className="h-11 border-border"
              autoComplete="given-name"
              {...register('nombres')}
            />
            {errors.nombres ? (
              <p className="text-xs text-destructive">{errors.nombres.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="apellidos"
              className="text-sm font-bold text-foreground"
            >
              Apellido del usuario
            </Label>
            <p className="text-xs text-muted-foreground italic">
              Ejemplo: Rodriguez Hernández
            </p>
            <Input
              id="apellidos"
              className="h-11 border-border"
              autoComplete="family-name"
              {...register('apellidos')}
            />
            {errors.apellidos ? (
              <p className="text-xs text-destructive">
                {errors.apellidos.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-bold text-foreground">
              Correo electrónico
            </Label>
            <p className="text-xs text-muted-foreground italic">
              Ejemplo: ejemplo@dominio.com
            </p>
            <Input
              id="email"
              type="email"
              className="h-11 border-border"
              autoComplete="email"
              {...register('email')}
            />
            {errors.email ? (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-bold text-foreground">
              Asignar Rol en la plataforma
            </Label>
            <p className="text-xs text-muted-foreground italic">
              Seleccione el rol que desempeñará el usuario.
            </p>
            <Controller
              name="rol"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={(value) => {
                    field.onChange(value as Role);
                    if (!requiresTemaPrincipal(value as Role)) {
                      setValue('temasPrincipales', [], {
                        shouldValidate: true,
                      });
                    }
                  }}
                >
                  <SelectTrigger className="h-11 w-full border-border bg-card">
                    <SelectValue placeholder="Asignar Rol" />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLE_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.rol ? (
              <p className="text-xs text-destructive">{errors.rol.message}</p>
            ) : null}
          </div>

          {showTemas ? (
            <div className="space-y-3">
              <div>
                <Label className="text-sm font-bold text-foreground">
                  Temas principales asignados
                </Label>
                <p className="text-xs text-muted-foreground italic">
                  Seleccione uno o varios temas. Puede seleccionar todos.
                </p>
              </div>
              <div className="space-y-3 rounded-md border border-border bg-muted/40 p-4">
                <label className="flex items-center gap-3 border-b border-border pb-3">
                  <Checkbox
                    checked={allTemasSelected}
                    onCheckedChange={(checked) =>
                      toggleTodosTemas(checked === true)
                    }
                    aria-label="Seleccionar todos los temas"
                  />
                  <span className="text-sm font-medium text-foreground">
                    Seleccionar todos
                  </span>
                </label>
                <div className="grid grid-cols-1 gap-3 pt-2 md:grid-cols-2">
                  {temas.map((tema) => {
                    const checked = temasPrincipales.includes(tema.nombre);
                    return (
                      <label
                        key={tema.id}
                        className="flex items-center gap-3 text-sm text-foreground"
                      >
                        <Checkbox
                          checked={checked}
                          onCheckedChange={(value) =>
                            toggleTema(tema.nombre, value === true)
                          }
                        />
                        <span>{tema.nombre}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
              {errors.temasPrincipales ? (
                <p className="text-xs text-destructive">
                  {errors.temasPrincipales.message}
                </p>
              ) : null}
            </div>
          ) : null}

          {serverError ? (
            <div className="rounded-md border border-destructive/30 bg-red-50 px-4 py-3 text-sm text-destructive">
              {serverError}
            </div>
          ) : null}
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={isPending}
            className="h-11 min-w-[140px] bg-primary px-8 text-primary-foreground hover:bg-[var(--brand-button-hover)]"
          >
            {isPending ? 'Guardando…' : 'Guardar'}
          </Button>
        </div>
      </form>

      {createdUserId ? (
        <TemporaryPasswordModal
          open={modalOpen}
          userId={createdUserId}
          temporaryPassword={temporaryPassword}
          onPasswordChange={setTemporaryPassword}
          onOpenChange={setModalOpen}
        />
      ) : null}
    </>
  );
}
