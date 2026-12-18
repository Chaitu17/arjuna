import React from 'react';
import { StyleSheet, StatusBar, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
  type Theme as NavTheme,
} from '@react-navigation/native';
import { ThemeProvider, useTheme } from '../theme';
import { LocaleProvider } from '../i18n';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { AppNavigator } from '../navigation/AppNavigator';
import { OpeningSequence, PALETTE, useLaunchPhase } from '../features/opening';
import { useDailyQuote } from '../features/daily-quote/useDailyQuote';

/** Bridges our design tokens into React Navigation's theme contract. */
const useNavigationTheme = (): NavTheme => {
  const theme = useTheme();
  const base = theme.isDark ? DarkTheme : DefaultTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.text,
      border: theme.colors.border,
    },
  };
};

/**
 * Owns the launch experience -> app transition; rendered inside all providers.
 *
 * Native splash -> OpeningSequence -> app.
 *
 * `useDailyQuote` is mounted here purely to warm the cache: today's verse
 * resolves *while* the opening plays, so the quote screen does not flash a
 * loader on arrival. The opening itself deliberately does not consume it.
 */
const AppContent: React.FC = () => {
  const theme = useTheme();
  const navTheme = useNavigationTheme();
  const { phase, advance } = useLaunchPhase();
  useDailyQuote();

  if (phase === 'resolving') {
    // Matches the native splash colour, so the handoff is invisible.
    return <View style={styles.launchGround} />;
  }

  if (phase === 'sequence') {
    return <OpeningSequence onComplete={advance} />;
  }

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.primary} />
      <NavigationContainer theme={navTheme}>
        <AppNavigator />
      </NavigationContainer>
    </>
  );
};

/**
 * Application root. Provider order matters: Theme and Locale sit above the
 * ErrorBoundary so the fallback UI is itself themed and localized.
 */
export const App: React.FC = () => {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ThemeProvider>
          <LocaleProvider>
            <ErrorBoundary>
              <AppContent />
            </ErrorBoundary>
          </LocaleProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  launchGround: {
    flex: 1,
    backgroundColor: PALETTE.background,
  },
});

export default App;
