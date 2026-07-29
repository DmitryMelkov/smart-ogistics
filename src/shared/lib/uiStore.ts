import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { ThemeMode } from '@/shared/theme/muiTheme';

type UiState = {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleThemeMode: () => void;
};

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      themeMode: 'light',
      setThemeMode: (mode) => {
        set({ themeMode: mode });
      },
      toggleThemeMode: () => {
        set({ themeMode: get().themeMode === 'light' ? 'dark' : 'light' });
      },
    }),
    {
      name: 'smart-ogistics-ui',
    },
  ),
);
