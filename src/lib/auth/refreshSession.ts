import 'server-only';

import { API_URL } from '@/lib/auth/cookies';
import {
  getRefreshToken,
  readSessionUser,
  setAuthSession,
} from '@/lib/auth/session';

export async function refreshSession(): Promise<boolean> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) return false;

  try {
    const response = await fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
      cache: 'no-store',
    });

    if (!response.ok) return false;

    const data = (await response.json().catch(() => null)) as {
      accessToken?: string;
      refreshToken?: string;
    } | null;

    if (!data?.accessToken || !data?.refreshToken) return false;

    const sessionUser = await readSessionUser();
    if (!sessionUser) return false;

    await setAuthSession({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      user: sessionUser,
    });
    return true;
  } catch {
    return false;
  }
}
