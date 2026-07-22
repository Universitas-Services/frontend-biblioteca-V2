import 'server-only';

import {
  mapAuthUser,
  readActiveAsignacion,
  readSessionUser,
  getAccessToken,
} from '@/lib/auth/session';
import type { User } from '@/types/role.types';

export async function getCurrentUser(): Promise<User | null> {
  const accessToken = await getAccessToken();
  const sessionUser = await readSessionUser();

  if (!accessToken || !sessionUser) {
    return null;
  }

  const active = await readActiveAsignacion();
  return mapAuthUser(sessionUser, active);
}
