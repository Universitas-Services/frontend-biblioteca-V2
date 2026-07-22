import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { User } from '@/types/role.types';
import { ROLES } from '@/types/role.types';

vi.mock('server-only', () => ({}));

const redirectMock = vi.fn();

vi.mock('next/navigation', () => ({
  redirect: (...args: unknown[]) => redirectMock(...args),
}));

describe('enforcePasswordChanged', () => {
  beforeEach(() => {
    redirectMock.mockReset();
  });

  it('llama redirect cuando mustChangePassword es true', async () => {
    const { enforcePasswordChanged } = await import('@/lib/auth/passwordGuard');

    const user: User = {
      id: '1',
      email: 'user@universitas.edu',
      nombres: 'Ana',
      apellidos: 'Pérez',
      isActivo: true,
      mustChangePassword: true,
      asignaciones: [
        {
          id: 'a1',
          rol: ROLES.CURADOR,
          temaPrincipal: 'Derecho Civil',
        },
      ],
    };

    enforcePasswordChanged(user);

    expect(redirectMock).toHaveBeenCalledWith('/change-password');
  });

  it('no llama redirect cuando mustChangePassword es false', async () => {
    const { enforcePasswordChanged } = await import('@/lib/auth/passwordGuard');

    const user: User = {
      id: '1',
      email: 'user@universitas.edu',
      nombres: 'Ana',
      apellidos: 'Pérez',
      isActivo: true,
      mustChangePassword: false,
      asignaciones: [],
    };

    enforcePasswordChanged(user);

    expect(redirectMock).not.toHaveBeenCalled();
  });
});
