'use server';

import { getCurrentUser } from '@/lib/auth/getCurrentUser';
import { enforceRoleAccess } from '@/lib/auth/roleGuard';
import {
  CreateDocumentoSchema,
  UpdateDocumentoSchema,
} from '@/lib/schemas/documentoSchema';
import * as documentoService from '@/services/documentoService';
import { ROLES } from '@/types/role.types';
import type { Documento } from '@/types/documento.types';

const DOCUMENTO_ROLES = [
  ROLES.CURADOR,
  ROLES.COORDINADOR_CURADURIA,
  ROLES.REVISOR,
] as const;

type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };

async function assertDocumentoAccess() {
  const user = await getCurrentUser();
  enforceRoleAccess(user, [...DOCUMENTO_ROLES]);
  return user;
}

export async function getDocumentosAction(): Promise<
  ActionResult<Documento[]>
> {
  await assertDocumentoAccess();

  try {
    const data = await documentoService.getAll();
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'No se pudieron listar los documentos',
    };
  }
}

export async function getDocumentoByIdAction(
  id: string,
): Promise<ActionResult<Documento>> {
  await assertDocumentoAccess();

  try {
    const data = await documentoService.getById(id);
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'No se pudo obtener el documento',
    };
  }
}

export async function createDocumentoAction(
  raw: unknown,
): Promise<ActionResult<Documento>> {
  await assertDocumentoAccess();

  const parsed = CreateDocumentoSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Datos inválidos',
    };
  }

  try {
    const data = await documentoService.create(parsed.data);
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'No se pudo crear el documento',
    };
  }
}

export async function updateDocumentoAction(
  id: string,
  raw: unknown,
): Promise<ActionResult<Documento>> {
  await assertDocumentoAccess();

  const parsed = UpdateDocumentoSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Datos inválidos',
    };
  }

  try {
    const data = await documentoService.update(id, parsed.data);
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'No se pudo actualizar el documento',
    };
  }
}

export async function deleteDocumentoAction(
  id: string,
): Promise<ActionResult> {
  await assertDocumentoAccess();

  try {
    await documentoService.remove(id);
    return { success: true, data: undefined };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'No se pudo eliminar el documento',
    };
  }
}
