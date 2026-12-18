import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '../../theme';
import { useTranslation } from '../../i18n';
import { getQuoteRepository } from '../../quotes';
import type { Quote } from '../../quotes';
import { QuoteListItem } from '../../components/QuoteListItem';
import { QuoteDetailModal } from '../../components/QuoteDetailModal';
import { ChapterPicker } from '../../components/ChapterPicker';

export const BrowseScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  const [allQuotes, setAllQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [chapter, setChapter] = useState<number | null>(null);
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

  const verseCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const quote of allQuotes) {
      counts[quote.chapter] = (counts[quote.chapter] ?? 0) + 1;
    }
    return counts;
  }, [allQuotes]);

  const filtered = useMemo(() => {
    let result = allQuotes;
    if (chapter !== null) {
      result = result.filter(q => q.chapter === chapter);
    }
    const trimmed = query.trim().toLowerCase();
    if (trimmed) {
      result = result.filter(q => {
        const allText = [
          q.sanskrit ?? '',
          ...Object.values(q.translations).map(tr => tr?.text ?? ''),
        ]
          .join(' ')
          .toLowerCase();
        return allText.includes(trimmed);
      });
    }
    return result;
  }, [allQuotes, chapter, query]);

  const renderItem = useCallback(
    ({ item }: { item: Quote }) => (
      <QuoteListItem quote={item} onPress={() => setSelectedQuote(item)} />
    ),
    [],
  );

  const keyExtractor = useCallback((item: Quote) => item.id, []);

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Search bar */}
      <View
        style={[
          styles.searchRow,
          { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
        ]}>
        <Text style={[styles.searchIcon, { color: theme.colors.textSecondary }]}>🔍</Text>
        <TextInput
          style={[styles.searchInput, { color: theme.colors.text }]}
          placeholder={t('browse.searchPlaceholder')}
          placeholderTextColor={theme.colors.textLight}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
      </View>

      <ChapterPicker selected={chapter} onSelect={setChapter} verseCounts={verseCounts} />

      {filtered.length > 0 ? (
        <Text style={[styles.countLabel, { color: theme.colors.textSecondary }]}>
          {t('browse.verseCount', { count: filtered.length })}
        </Text>
      ) : null}

      {/* List */}
      {filtered.length === 0 ? (
        <View style={styles.centered}>
          <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
            {chapter !== null && (verseCounts[chapter] ?? 0) === 0
              ? t('browse.chapterEmpty')
              : t('browse.noResults')}
          </Text>
          <Text style={[styles.emptyHint, { color: theme.colors.textSecondary }]}>
            {chapter !== null && (verseCounts[chapter] ?? 0) === 0
              ? t('browse.chapterEmptyHint')
              : t('browse.noResultsHint')}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.list}
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
        />
      )}

      <QuoteDetailModal quote={selectedQuote} onClose={() => setSelectedQuote(null)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, paddingVertical: 0 },
  countLabel: {
    fontSize: 12,
    marginHorizontal: 20,
    marginBottom: 4,
  },
  list: { paddingBottom: 24, paddingTop: 4 },
  emptyTitle: { fontSize: 17, fontWeight: '600', marginBottom: 8 },
  emptyHint: { fontSize: 14, textAlign: 'center' },
});
