import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { User } from '@/types/role.types';

interface SessionState {
  user: User | null;
  setUser: (user: User | null) => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>()(
  immer((set) => ({
    user: null,
    setUser: (user) =>
      set((state) => {
        state.user = user;
      }),
    clearSession: () =>
      set((state) => {
        state.user = null;
      }),
  })),
);
