/**
 * Design tokens. Colors have light and dark variants; spacing, radius,
 * typography, and shadow scales are shared. Components consume these through
 * `useTheme()` and never hardcode raw values, which is what makes dark mode and
 * future re-theming a data change rather than a code change.
 */

export interface ThemeColors {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  /** Text/icon color that sits on top of `primary`. */
  onPrimary: string;
  accent: string; // gold, used for sacred accents (Om, highlights)
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textSecondary: string;
  textLight: string;
  border: string;
  error: string;
  success: string;
  favorite: string;
  shadow: string;
}

export const lightColors: ThemeColors = {
  primary: '#8B4513',
  primaryDark: '#654321',
  primaryLight: '#A0522D',
  onPrimary: '#FFFFFF',
  accent: '#D4AF37',
  background: '#FFF8E7',
  surface: '#FFFFFF',
  surfaceAlt: '#F5E6D3',
  text: '#2C1810',
  textSecondary: '#6B5B4E',
  textLight: '#998877',
  border: '#E7DBC9',
  error: '#D32F2F',
  success: '#388E3C',
  favorite: '#E5544B',
  shadow: '#000000',
};

export const darkColors: ThemeColors = {
  primary: '#C8874F',
  primaryDark: '#8B4513',
  primaryLight: '#E0A96D',
  onPrimary: '#1A120B',
  accent: '#E6C15A',
  background: '#1A120B',
  surface: '#241812',
  surfaceAlt: '#2E2018',
  text: '#F5ECE0',
  textSecondary: '#C9B8A6',
  textLight: '#8F8072',
  border: '#3A2A1E',
  error: '#EF5350',
  success: '#66BB6A',
  favorite: '#FF6B6B',
  shadow: '#000000',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 20,
  round: 9999,
} as const;

export const typography = {
  h1: { fontSize: 32, fontWeight: 'bold' as const, lineHeight: 40 },
  h2: { fontSize: 24, fontWeight: 'bold' as const, lineHeight: 32 },
  h3: { fontSize: 20, fontWeight: '600' as const, lineHeight: 28 },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
  bodySmall: { fontSize: 14, fontWeight: '400' as const, lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '400' as const, lineHeight: 16 },
} as const;

export const createShadows = (shadowColor: string) => ({
  small: {
    shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
});

export interface Theme {
  isDark: boolean;
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  shadows: ReturnType<typeof createShadows>;
}

export const buildTheme = (isDark: boolean): Theme => {
  const colors = isDark ? darkColors : lightColors;
  return {
    isDark,
    colors,
    spacing,
    radius,
    typography,
    shadows: createShadows(colors.shadow),
  };
};
