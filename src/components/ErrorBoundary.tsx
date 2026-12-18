import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../theme';
import { useTranslation } from '../i18n';
import { logger } from '../utils/logger';

const ErrorFallback: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={styles.emoji}>🙏</Text>
      <Text style={[theme.typography.h3, { color: theme.colors.text }]}>{t('error.title')}</Text>
      <Text style={[theme.typography.body, styles.message, { color: theme.colors.textSecondary }]}>
        {t('error.message')}
      </Text>
    </View>
  );
};

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Catches render-time errors anywhere below it and shows a calm, localized
 * fallback instead of a crash. Errors are routed through the logger so they can
 * later be forwarded to a crash-reporting backend.
 */
export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    logger.error('Uncaught UI error', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  message: {
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 320,
  },
});
