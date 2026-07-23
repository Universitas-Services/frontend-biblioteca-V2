import { z } from 'zod';
import { ROLES } from '@/types/role.types';
import type { CreateUserInput, RolUsuario } from '@/types/usuario.types';
import { ROL_USUARIO_VALUES } from '@/types/usuario.types';

export const ROLES_CON_TEMA: RolUsuario[] = [
  ROLES.CURADOR,
  ROLES.REVISOR,
  ROLES.COORDINADOR_CURADURIA,
];

export const TEMA_SISTEMA = 'SISTEMA';

export function requiresTemaPrincipal(rol: RolUsuario | ''): boolean {
  return rol !== '' && ROLES_CON_TEMA.includes(rol);
}

export const createUsuarioFormSchema = z
  .object({
    nombres: z.string().trim().min(1, 'El nombre es obligatorio.'),
    apellidos: z.string().trim().min(1, 'El apellido es obligatorio.'),
    email: z
      .string()
      .trim()
      .min(1, 'El correo electrónico es obligatorio.')
      .email('Ingrese un correo electrónico válido.'),
    rol: z.enum(ROL_USUARIO_VALUES, {
      message: 'Debe asignar un rol en la plataforma.',
    }),
    temasPrincipales: z.array(z.string().trim().min(1)),
  })
  .superRefine((data, ctx) => {
    if (
      requiresTemaPrincipal(data.rol) &&
      data.temasPrincipales.length === 0
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['temasPrincipales'],
        message: 'Debe seleccionar al menos un tema principal.',
      });
    }
  });

export type CreateUsuarioFormValues = z.infer<typeof createUsuarioFormSchema>;

/** Body Nest — sin password. */
export const createUserInputSchema = z.object({
  email: z.string().trim().email(),
  nombres: z.string().trim().min(1),
  apellidos: z.string().trim().min(1),
  asignaciones: z
    .array(
      z.object({
        rol: z.enum(ROL_USUARIO_VALUES),
        temaPrincipal: z.string().trim().min(1),
      }),
    )
    .min(1, 'Debe incluir al menos una asignación.'),
});

export function toCreateUserInput(
  values: CreateUsuarioFormValues,
): CreateUserInput {
  if (requiresTemaPrincipal(values.rol)) {
    return {
      email: values.email,
      nombres: values.nombres,
      apellidos: values.apellidos,
      asignaciones: values.temasPrincipales.map((temaPrincipal) => ({
        rol: values.rol,
        temaPrincipal,
      })),
    };
  }

  return {
    email: values.email,
    nombres: values.nombres,
    apellidos: values.apellidos,
    asignaciones: [
      {
        rol: values.rol,
        temaPrincipal: TEMA_SISTEMA,
      },
    ],
  };
}
