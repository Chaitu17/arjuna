import React, { createContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useSettingsStore } from '../store/settingsStore';
import { buildTheme, type Theme } from './tokens';

export const ThemeContext = createContext<Theme | null>(null);

/**
 * Resolves the effective theme from the user's preference (`light`/`dark`/
 * `system`) combined with the OS color scheme, and memoizes the token set so
 * consumers only re-render when the resolved theme actually changes.
 */
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const themeMode = useSettingsStore(state => state.themeMode);
  const systemScheme = useColorScheme();

  const isDark = themeMode === 'system' ? systemScheme === 'dark' : themeMode === 'dark';

  const theme = useMemo(() => buildTheme(isDark), [isDark]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};
