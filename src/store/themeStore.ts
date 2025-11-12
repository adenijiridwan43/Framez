import { create } from 'zustand';
import { darkTheme, lightTheme } from '../theme/colors';

interface ThemeState {
  isDark: boolean;
  colors: typeof darkTheme;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  isDark: true,
  colors: darkTheme,
  toggleTheme: () =>
    set((state) => ({
      isDark: !state.isDark,
      colors: !state.isDark ? darkTheme : lightTheme,
    })),
}));