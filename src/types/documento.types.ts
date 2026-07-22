export const DOCUMENTO_ESTADOS = {
  BORRADOR: 'BORRADOR',
  EN_REVISION: 'EN_REVISION',
  PUBLICADO: 'PUBLICADO',
  RECHAZADO: 'RECHAZADO',
} as const;

export type DocumentoEstado =
  (typeof DOCUMENTO_ESTADOS)[keyof typeof DOCUMENTO_ESTADOS];

export interface Documento {
  id: string;
  titulo: string;
  estado: DocumentoEstado;
  temaPrincipal: string;
  tieneOCR: boolean;
  createdAt: string;
  updatedAt: string;
}
