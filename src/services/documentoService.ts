import 'server-only';

import { cookies } from 'next/headers';
import type { Documento } from '@/types/documento.types';
import type {
  CreateDocumentoInput,
  UpdateDocumentoInput,
} from '@/lib/schemas/documentoSchema';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
const AUTH_COOKIE = 'universitas-auth-token';

async function getAuthHeaders(): Promise<HeadersInit> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;

  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as
      | { message?: string }
      | null;
    throw new Error(
      body?.message ?? `Error en documentos (${response.status})`,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export async function getAll(): Promise<Documento[]> {
  const response = await fetch(`${API_URL}/documentos`, {
    headers: await getAuthHeaders(),
    cache: 'no-store',
  });
  return handleResponse<Documento[]>(response);
}

export async function getById(id: string): Promise<Documento> {
  const response = await fetch(`${API_URL}/documentos/${id}`, {
    headers: await getAuthHeaders(),
    cache: 'no-store',
  });
  return handleResponse<Documento>(response);
}

export async function create(data: CreateDocumentoInput): Promise<Documento> {
  const response = await fetch(`${API_URL}/documentos`, {
    method: 'POST',
    headers: await getAuthHeaders(),
    body: JSON.stringify(data),
    cache: 'no-store',
  });
  return handleResponse<Documento>(response);
}

export async function update(
  id: string,
  data: UpdateDocumentoInput,
): Promise<Documento> {
  const response = await fetch(`${API_URL}/documentos/${id}`, {
    method: 'PATCH',
    headers: await getAuthHeaders(),
    body: JSON.stringify(data),
    cache: 'no-store',
  });
  return handleResponse<Documento>(response);
}

export async function remove(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/documentos/${id}`, {
    method: 'DELETE',
    headers: await getAuthHeaders(),
    cache: 'no-store',
  });
  await handleResponse<void>(response);
}
