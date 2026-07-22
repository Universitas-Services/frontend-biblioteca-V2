import { describe, expect, it } from 'vitest';
import {
  canApproveDocument,
  canAuditDocuments,
  canEditDocument,
} from '@/lib/permissions/roleAccess';
import { ROLES } from '@/types/role.types';

describe('canEditDocument', () => {
  it('retorna true para CURADOR, COORDINADOR_CURADURIA y REVISOR', () => {
    expect(canEditDocument(ROLES.CURADOR)).toBe(true);
    expect(canEditDocument(ROLES.COORDINADOR_CURADURIA)).toBe(true);
    expect(canEditDocument(ROLES.REVISOR)).toBe(true);
  });

  it('retorna false para ADMINISTRADOR y SUPERVISORES', () => {
    expect(canEditDocument(ROLES.ADMINISTRADOR)).toBe(false);
    expect(canEditDocument(ROLES.SUPERVISOR_JURIDICO)).toBe(false);
    expect(canEditDocument(ROLES.SUPERVISOR_EDITORIAL)).toBe(false);
    expect(canEditDocument(ROLES.SUPERVISOR_SEO)).toBe(false);
  });
});

describe('canApproveDocument', () => {
  it('retorna true solo para REVISOR', () => {
    expect(canApproveDocument(ROLES.REVISOR)).toBe(true);
    expect(canApproveDocument(ROLES.CURADOR)).toBe(false);
    expect(canApproveDocument(ROLES.COORDINADOR_CURADURIA)).toBe(false);
    expect(canApproveDocument(ROLES.ADMINISTRADOR)).toBe(false);
    expect(canApproveDocument(ROLES.SUPERVISOR_JURIDICO)).toBe(false);
  });
});

describe('canAuditDocuments', () => {
  it('retorna true para SUPERVISORES y ADMINISTRADOR', () => {
    expect(canAuditDocuments(ROLES.SUPERVISOR_JURIDICO)).toBe(true);
    expect(canAuditDocuments(ROLES.SUPERVISOR_EDITORIAL)).toBe(true);
    expect(canAuditDocuments(ROLES.SUPERVISOR_SEO)).toBe(true);
    expect(canAuditDocuments(ROLES.ADMINISTRADOR)).toBe(true);
  });

  it('retorna false para roles operativos de edición', () => {
    expect(canAuditDocuments(ROLES.CURADOR)).toBe(false);
    expect(canAuditDocuments(ROLES.REVISOR)).toBe(false);
  });
});
