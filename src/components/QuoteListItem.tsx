import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../theme';
import { useTranslation } from '../i18n';
import { getQuoteText } from '../quotes';
import { useFavoritesStore } from '../store/favoritesStore';
import type { Quote } from '../quotes';

interface Props {
  quote: Quote;
  onPress?: () => void;
}

/**
 * Compact, tappable row used in Browse and Favourites lists.
 * Shows chapter/verse badge, a two-line excerpt, Sanskrit snippet, and a
 * heart toggle — all driven by the active language and favorites store.
 */
export const QuoteListItem: React.FC<Props> = ({ quote, onPress }) => {
  const theme = useTheme();
  const { t, language } = useTranslation();
  const isFav = useFavoritesStore(s => s.isFavorite(quote.id));
  const toggle = useFavoritesStore(s => s.toggle);

  const { text } = getQuoteText(quote, language);

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        styles.row,
        theme.shadows.small,
        { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
      ]}>
      {/*
        Citation, not a score.

        Bare stacked numbers read as a date or a ranking. Labelling the two
        values Ch / V — the same pairing Gita editions print as 2.47 — is what
        makes the badge parse as a reference at a glance. The full spoken form
        stays on the accessibility label.
      */}
      <View
        accessible
        accessibilityLabel={t('daily.chapterVerse', {
          chapter: quote.chapter,
          verse: quote.verse,
        })}
        style={[styles.badge, { backgroundColor: theme.colors.primary }]}>
        <View style={styles.badgeCol}>
          <Text style={[styles.badgeLabel, { color: theme.colors.accent }]}>
            {t('browse.citationChapter')}
          </Text>
          <Text style={[styles.badgeNum, { color: theme.colors.onPrimary }]}>{quote.chapter}</Text>
        </View>
        <Text style={[styles.badgeSep, { color: theme.colors.accent }]}>·</Text>
        <View style={styles.badgeCol}>
          <Text style={[styles.badgeLabel, { color: theme.colors.accent }]}>
            {t('browse.citationVerse')}
          </Text>
          <Text style={[styles.badgeNum, { color: theme.colors.onPrimary }]}>{quote.verse}</Text>
        </View>
      </View>

      {/* Text body */}
      <View style={styles.body}>
        {quote.sanskrit ? (
          <Text numberOfLines={1} style={[styles.sanskrit, { color: theme.colors.textSecondary }]}>
            {quote.sanskrit}
          </Text>
        ) : null}
        <Text numberOfLines={3} style={[styles.excerpt, { color: theme.colors.text }]}>
          {text}
        </Text>
      </View>

      {/* Heart toggle */}
      <TouchableOpacity
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        accessibilityRole="button"
        accessibilityLabel={isFav ? t('quote.removeFavorite') : t('quote.addFavorite')}
        onPress={() => toggle(quote.id)}
        style={styles.heart}>
        <Text
          style={[styles.heartIcon, { color: isFav ? theme.colors.accent : theme.colors.border }]}>
          {isFav ? '♥' : '♡'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    marginHorizontal: 16,
    marginVertical: 6,
    overflow: 'hidden',
  },
  badge: {
    width: 72,
    alignSelf: 'stretch',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 6,
  },
  badgeCol: {
    alignItems: 'center',
    minWidth: 22,
  },
  badgeLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  badgeNum: {
    fontSize: 16,
    fontWeight: '700',
  },
  badgeSep: {
    fontSize: 14,
    fontWeight: '600',
    marginHorizontal: 3,
    marginTop: 12,
  },
  body: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  sanskrit: {
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  excerpt: {
    fontSize: 14,
    lineHeight: 20,
  },
  heart: {
    paddingHorizontal: 14,
    paddingVertical: 16,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  heartIcon: {
    fontSize: 22,
  },
});
