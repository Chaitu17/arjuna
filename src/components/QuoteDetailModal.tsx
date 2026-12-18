import React from 'react';
import {
  Modal,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../theme';
import { useTranslation } from '../i18n';
import { getQuoteText } from '../quotes';
import { useFavoritesStore } from '../store/favoritesStore';
import type { Quote } from '../quotes';

interface Props {
  quote: Quote | null;
  onClose: () => void;
}

/**
 * Full-screen modal showing a single verse — Sanskrit, translation,
 * chapter/verse reference, and a heart toggle.
 * Opened when the user taps a row in Browse or Favourites.
 */
export const QuoteDetailModal: React.FC<Props> = ({ quote, onClose }) => {
  const theme = useTheme();
  const { t, language } = useTranslation();
  const isFav = useFavoritesStore(s => (quote ? s.isFavorite(quote.id) : false));
  const toggle = useFavoritesStore(s => s.toggle);

  if (!quote) {
    return null;
  }

  const { text } = getQuoteText(quote, language);

  return (
    <Modal
      visible={!!quote}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
          <TouchableOpacity
            onPress={onClose}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityRole="button"
            accessibilityLabel="Close">
            <Text style={[styles.closeIcon, { color: theme.colors.textSecondary }]}>✕</Text>
          </TouchableOpacity>

          <Text style={[styles.headerTitle, { color: theme.colors.primary }]}>
            {t('daily.chapterVerse', { chapter: quote.chapter, verse: quote.verse })}
          </Text>

          <TouchableOpacity
            onPress={() => toggle(quote.id)}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityRole="button"
            accessibilityLabel={isFav ? t('quote.removeFavorite') : t('quote.addFavorite')}>
            <Text
              style={[
                styles.heartIcon,
                { color: isFav ? theme.colors.accent : theme.colors.textLight },
              ]}>
              {isFav ? '♥' : '♡'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* OM symbol */}
          <Text style={[styles.om, { color: theme.colors.accent }]}>ॐ</Text>

          {/* Sanskrit */}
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

          {/* Translation */}
          <View
            style={[
              styles.card,
              theme.shadows.medium,
              { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
            ]}>
            <Text style={[styles.translationText, { color: theme.colors.text }]}>{text}</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  closeIcon: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  heartIcon: {
    fontSize: 24,
  },
  content: {
    padding: 24,
    alignItems: 'center',
  },
  om: {
    fontSize: 52,
    marginBottom: 20,
  },
  sanskritBox: {
    width: '100%',
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
    borderLeftWidth: 4,
  },
  sanskrit: {
    fontSize: 17,
    lineHeight: 30,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  card: {
    width: '100%',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
  },
  translationText: {
    fontSize: 19,
    lineHeight: 32,
    textAlign: 'center',
    fontWeight: '500',
  },
});
