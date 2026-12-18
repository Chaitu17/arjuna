import React, { useEffect, useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Share,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../../theme';
import { useTranslation } from '../../i18n';
import { config } from '../../config';
import { getQuoteText } from '../../quotes';
import { logger } from '../../utils/logger';
import { formatDisplayDate } from '../../utils/date';
import { useFavoritesStore } from '../../store/favoritesStore';
import { useDailyQuote } from './useDailyQuote';

export const DailyQuoteScreen: React.FC = () => {
  const theme = useTheme();
  const { t, language } = useTranslation();
  const { quote, status, reload } = useDailyQuote();
  const isFav = useFavoritesStore(s => (quote ? s.isFavorite(quote.id) : false));
  const toggleFav = useFavoritesStore(s => s.toggle);

  const { weekday, date: datePart } = useMemo(
    () => formatDisplayDate(new Date(), language),
    // Re-format when language changes; date is stable within a day.

    [language],
  );

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    if (status !== 'ready') {
      return;
    }
    fadeAnim.setValue(0);
    slideAnim.setValue(24);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [status, language, quote, fadeAnim, slideAnim]);

  const handleShare = async () => {
    if (!quote) {
      return;
    }
    const { text } = getQuoteText(quote, language);
    try {
      await Share.share({
        message: t('daily.shareMessage', {
          chapter: quote.chapter,
          verse: quote.verse,
          text,
          sanskrit: quote.sanskrit ?? '',
        }),
      });
    } catch (error) {
      logger.warn('Share failed', error);
    }
  };

  if (status === 'loading') {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.loadingText, { color: theme.colors.textSecondary }]}>
          {t('daily.loading')}
        </Text>
      </View>
    );
  }

  if (status === 'error' || !quote) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <Text style={styles.errorEmoji}>🕉️</Text>
        <Text style={[theme.typography.body, { color: theme.colors.text }]}>
          {t('daily.error')}
        </Text>
        <TouchableOpacity
          onPress={reload}
          style={[styles.retryButton, { backgroundColor: theme.colors.primary }]}>
          <Text style={[styles.retryText, { color: theme.colors.onPrimary }]}>
            {t('daily.retry')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const { text } = getQuoteText(quote, language);

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <View style={[styles.dateBadge, { backgroundColor: theme.colors.primary }]}>
        <Text style={[styles.weekday, { color: theme.colors.accent }]}>{weekday}</Text>
        <Text style={[styles.dateText, { color: theme.colors.onPrimary }]}>{datePart}</Text>
      </View>

      <Animated.View
        style={[
          styles.card,
          theme.shadows.medium,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}>
        <Text style={[styles.om, { color: theme.colors.accent }]}>ॐ</Text>

        {/* Favourite toggle */}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={isFav ? t('quote.removeFavorite') : t('quote.addFavorite')}
          onPress={() => quote && toggleFav(quote.id)}
          style={styles.heartBtn}>
          <Text
            style={[
              styles.heartIcon,
              { color: isFav ? theme.colors.accent : theme.colors.border },
            ]}>
            {isFav ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>

        <Text style={[styles.reference, { color: theme.colors.primary }]}>
          {t('daily.chapterVerse', {
            chapter: quote.chapter,
            verse: quote.verse,
          })}
        </Text>

        {quote.sanskrit ? (
          <View
            style={[
              styles.sanskritBox,
              {
                backgroundColor: theme.colors.surfaceAlt,
                borderLeftColor: theme.colors.accent,
              },
            ]}>
            <Text style={[styles.sanskrit, { color: theme.colors.text }]}>{quote.sanskrit}</Text>
          </View>
        ) : null}

        <Text style={[styles.quoteText, { color: theme.colors.text }]}>{text}</Text>
      </Animated.View>

      {config.featureFlags.sharing ? (
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={t('daily.share')}
          style={[styles.shareButton, { backgroundColor: theme.colors.primary }]}
          onPress={handleShare}>
          <Text style={[styles.shareText, { color: theme.colors.onPrimary }]}>
            {t('daily.share')}
          </Text>
        </TouchableOpacity>
      ) : null}

      <Text style={[styles.footer, { color: theme.colors.textLight }]}>{t('daily.footer')}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 20,
    alignItems: 'center',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  errorEmoji: {
    fontSize: 44,
    marginBottom: 12,
  },
  retryButton: {
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
  },
  retryText: {
    fontWeight: '600',
  },
  dateBadge: {
    paddingHorizontal: 26,
    paddingVertical: 12,
    borderRadius: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  weekday: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  dateText: {
    fontSize: 18,
    fontWeight: '700',
  },
  card: {
    width: '100%',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
  },
  om: {
    fontSize: 38,
    textAlign: 'center',
    marginBottom: 4,
  },
  heartBtn: {
    alignSelf: 'center',
    paddingVertical: 4,
    marginBottom: 10,
  },
  heartIcon: {
    fontSize: 26,
    textAlign: 'center',
  },
  reference: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: 16,
  },
  sanskritBox: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 3,
  },
  sanskrit: {
    fontSize: 16,
    lineHeight: 28,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  quoteText: {
    fontSize: 18,
    lineHeight: 30,
    textAlign: 'center',
    fontWeight: '500',
  },
  shareButton: {
    marginTop: 24,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 26,
  },
  shareText: {
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    marginTop: 28,
    marginBottom: 12,
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
