'use server';

import { getCurrentUser } from '@/lib/auth/getCurrentUser';
import { enforceRoleAccess } from '@/lib/auth/roleGuard';
import {
  createUserInputSchema,
  createUsuarioFormSchema,
  toCreateUserInput,
} from '@/lib/schemas/usuario.schemas';
import * as usuarioService from '@/services/usuarioService';
import { ROLES } from '@/types/role.types';
import type { CreateOrRegeneratePasswordResponse } from '@/types/usuario.types';

type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };

async function assertAdminAccess() {
  const user = await getCurrentUser();
  enforceRoleAccess(user, ROLES.ADMINISTRADOR);
  return user;
}

export async function createUsuarioAction(
  raw: unknown,
): Promise<ActionResult<CreateOrRegeneratePasswordResponse>> {
  await assertAdminAccess();

  const formParsed = createUsuarioFormSchema.safeParse(raw);
  if (!formParsed.success) {
    return {
      success: false,
      error:
        formParsed.error.issues[0]?.message ?? 'Datos de formulario inválidos',
    };
  }

  const input = toCreateUserInput(formParsed.data);
  const bodyParsed = createUserInputSchema.safeParse(input);
  if (!bodyParsed.success) {
    return {
      success: false,
      error:
        bodyParsed.error.issues[0]?.message ??
        'No se pudo armar el cuerpo de creación',
    };
  }

  try {
    const data = await usuarioService.create(bodyParsed.data);
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'No se pudo crear el usuario',
    };
  }
}

export async function regeneratePasswordAction(
  id: string,
): Promise<ActionResult<CreateOrRegeneratePasswordResponse>> {
  await assertAdminAccess();

  if (!id.trim()) {
    return { success: false, error: 'Identificador de usuario inválido' };
  }

  try {
    const data = await usuarioService.regeneratePassword(id);
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'No se pudo regenerar la contraseña',
    };
  }
}
