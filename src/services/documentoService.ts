import 'server-only';

import { cookies } from 'next/headers';
import { API_URL, COOKIE_ACCESS } from '@/lib/auth/cookies';
import { refreshSession } from '@/lib/auth/refreshSession';
import type { Documento } from '@/types/documento.types';
import type {
  CreateDocumentoInput,
  UpdateDocumentoInput,
} from '@/lib/schemas/documentoSchema';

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
    throw new Error(message ?? `Error en documentos (${response.status})`);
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

export async function getAll(): Promise<Documento[]> {
  const response = await apiFetch('/documentos');
  return handleResponse<Documento[]>(response);
}

export async function getById(id: string): Promise<Documento> {
  const response = await apiFetch(`/documentos/${id}`);
  return handleResponse<Documento>(response);
}

export async function create(data: CreateDocumentoInput): Promise<Documento> {
  const response = await apiFetch('/documentos', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return handleResponse<Documento>(response);
}

export async function update(
  id: string,
  data: UpdateDocumentoInput,
): Promise<Documento> {
  const response = await apiFetch(`/documentos/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
  return handleResponse<Documento>(response);
}

export async function remove(id: string): Promise<void> {
  const response = await apiFetch(`/documentos/${id}`, {
    method: 'DELETE',
  });
  await handleResponse<void>(response);
}
