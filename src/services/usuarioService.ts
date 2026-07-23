import 'server-only';

import { cookies } from 'next/headers';
import { API_URL, COOKIE_ACCESS } from '@/lib/auth/cookies';
import { refreshSession } from '@/lib/auth/refreshSession';
import type {
  CreateOrRegeneratePasswordResponse,
  CreateUserInput,
} from '@/types/usuario.types';

async function getAuthHeaders(): Promise<HeadersInit> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_ACCESS)?.value;

  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as
      | { message?: string | string[] }
      | null;
    const message = Array.isArray(body?.message)
      ? body.message[0]
      : body?.message;
    throw new Error(message ?? `Error en usuarios (${response.status})`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function apiFetch(
  path: string,
  init?: RequestInit,
  retried = false,
): Promise<Response> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      ...(await getAuthHeaders()),
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
  });

  if (response.status === 401 && !retried) {
    const refreshed = await refreshSession();
    if (refreshed) {
      return apiFetch(path, init, true);
    }
  }

  return response;
}

export async function create(
  data: CreateUserInput,
): Promise<CreateOrRegeneratePasswordResponse> {
  const response = await apiFetch('/users', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return handleResponse<CreateOrRegeneratePasswordResponse>(response);
}

export async function regeneratePassword(
  id: string,
): Promise<CreateOrRegeneratePasswordResponse> {
  const response = await apiFetch(`/users/${id}/regenerate-password`, {
    method: 'POST',
  });
  return handleResponse<CreateOrRegeneratePasswordResponse>(response);
}
