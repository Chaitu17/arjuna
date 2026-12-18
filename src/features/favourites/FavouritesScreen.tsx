import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '../../theme';
import { useTranslation } from '../../i18n';
import { getQuoteRepository } from '../../quotes';
import type { Quote } from '../../quotes';
import { useFavoritesStore } from '../../store/favoritesStore';
import { QuoteListItem } from '../../components/QuoteListItem';
import { QuoteDetailModal } from '../../components/QuoteDetailModal';

export const FavouritesScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  const favIds = useFavoritesStore(s => s.ids);
  const [allQuotes, setAllQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  useEffect(() => {
    let cancelled = false;
    getQuoteRepository()
      .getAllQuotes()
      .then(quotes => {
        if (!cancelled) {
          setAllQuotes(quotes);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const favourites = allQuotes.filter(q => favIds.includes(q.id));

  if (favourites.length === 0) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <Text style={styles.emptyEmoji}>🕉️</Text>
        <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
          {t('favorites.empty')}
        </Text>
        <Text style={[styles.emptyHint, { color: theme.colors.textSecondary }]}>
          {t('favorites.emptyHint')}
        </Text>
      </View>
    );
  }

  return (
    <>
      <FlatList
        style={{ backgroundColor: theme.colors.background }}
        data={favourites}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <QuoteListItem quote={item} onPress={() => setSelectedQuote(item)} />
        )}
        contentContainerStyle={styles.list}
      />
      <QuoteDetailModal quote={selectedQuote} onClose={() => setSelectedQuote(null)} />
    </>
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyEmoji: { fontSize: 52, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  emptyHint: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  list: { paddingVertical: 12, paddingBottom: 28 },
});
