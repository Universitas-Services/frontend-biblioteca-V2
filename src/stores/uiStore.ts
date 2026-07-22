import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

interface UiState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebar: (open: boolean) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    immer((set) => ({
      sidebarOpen: true,
      toggleSidebar: () =>
        set((state) => {
          state.sidebarOpen = !state.sidebarOpen;
        }),
      setSidebar: (open) =>
        set((state) => {
          state.sidebarOpen = open;
        }),
    })),
    { name: 'universitas-ui-prefs' },
  ),
);
