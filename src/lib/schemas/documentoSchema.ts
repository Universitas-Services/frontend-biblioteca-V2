import { z } from 'zod';
import { DOCUMENTO_ESTADOS } from '@/types/documento.types';

export const documentoEstadoSchema = z.enum([
  DOCUMENTO_ESTADOS.BORRADOR,
  DOCUMENTO_ESTADOS.EN_REVISION,
  DOCUMENTO_ESTADOS.PUBLICADO,
  DOCUMENTO_ESTADOS.RECHAZADO,
]);

export const CreateDocumentoSchema = z.object({
  titulo: z
    .string()
    .min(3, 'El título debe tener al menos 3 caracteres')
    .max(300, 'El título no puede superar 300 caracteres'),
  temaPrincipal: z
    .string()
    .min(2, 'El tema principal es obligatorio')
    .max(200, 'El tema principal no puede superar 200 caracteres'),
  tieneOCR: z.boolean().default(false),
});

export const UpdateDocumentoSchema = z.object({
  titulo: z
    .string()
    .min(3, 'El título debe tener al menos 3 caracteres')
    .max(300, 'El título no puede superar 300 caracteres')
    .optional(),
  temaPrincipal: z
    .string()
    .min(2, 'El tema principal es obligatorio')
    .max(200, 'El tema principal no puede superar 200 caracteres')
    .optional(),
  tieneOCR: z.boolean().optional(),
  estado: documentoEstadoSchema.optional(),
});

export type CreateDocumentoInput = z.infer<typeof CreateDocumentoSchema>;
export type UpdateDocumentoInput = z.infer<typeof UpdateDocumentoSchema>;
