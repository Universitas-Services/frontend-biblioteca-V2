import 'server-only';

import { redirect } from 'next/navigation';
import type { User } from '@/types/role.types';

export function enforcePasswordChanged(user: User): void {
  if (user.mustChangePassword === true) {
    redirect('/change-password');
  }
}
