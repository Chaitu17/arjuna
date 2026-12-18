import { useContext } from 'react';
import { ThemeContext } from './ThemeProvider';
import type { Theme } from './tokens';

/**
 * Access the active theme tokens. Must be used within a `ThemeProvider`.
 */
export const useTheme = (): Theme => {
  const theme = useContext(ThemeContext);
  if (theme == null) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return theme;
};
