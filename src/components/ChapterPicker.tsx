import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme';
import { useTranslation } from '../i18n';
import { CHAPTERS, getChapterName } from '../quotes';

interface Props {
  selected: number | null;
  onSelect: (chapter: number | null) => void;
  /** How many loaded verses sit in each chapter. Missing keys mean none yet. */
  verseCounts: Record<number, number>;
}

/**
 * Single chapter control: a named selector that opens a sheet of all eighteen
 * adhyayas.
 *
 * A second horizontal number rail was tried and dropped. Two filters for the
 * same axis is one too many — the rail cannot carry yoga titles, and the sheet
 * already lists every chapter with its number. Quran apps and YouVersion keep
 * one named list for this reason.
 */
export const ChapterPicker: React.FC<Props> = ({ selected, onSelect, verseCounts }) => {
  const theme = useTheme();
  const { t, language } = useTranslation();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);

  const currentLabel =
    selected === null ? t('browse.allChaptersTitle') : getChapterName(selected, language);

  const currentNumber = selected === null ? null : String(selected);

  const rows = useMemo(
    () => [
      {
        number: null as number | null,
        name: t('browse.allChaptersTitle'),
        count: null as number | null,
      },
      ...CHAPTERS.map(chapter => ({
        number: chapter.number,
        name: getChapterName(chapter.number, language),
        count: verseCounts[chapter.number] ?? 0,
      })),
    ],
    [language, t, verseCounts],
  );

  const choose = (chapter: number | null) => {
    onSelect(chapter);
    setOpen(false);
  };

  return (
    <View>
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={t('browse.chooseChapter')}
        onPress={() => setOpen(true)}
        style={[
          styles.selector,
          { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
        ]}>
        {currentNumber ? (
          <View style={[styles.selectorNumWrap, { backgroundColor: theme.colors.primary }]}>
            <Text style={[styles.selectorNum, { color: theme.colors.onPrimary }]}>
              {currentNumber}
            </Text>
          </View>
        ) : (
          <View style={[styles.selectorNumWrap, { backgroundColor: theme.colors.surfaceAlt }]}>
            <Text style={[styles.selectorNum, { color: theme.colors.textSecondary }]}>ॐ</Text>
          </View>
        )}
        <View style={styles.selectorCopy}>
          <Text style={[styles.selectorHint, { color: theme.colors.textSecondary }]}>
            {t('browse.chooseChapter')}
          </Text>
          <Text numberOfLines={1} style={[styles.selectorTitle, { color: theme.colors.text }]}>
            {currentLabel}
          </Text>
        </View>
        <Text style={[styles.chevron, { color: theme.colors.textLight }]}>▾</Text>
      </TouchableOpacity>

      <Modal
        visible={open}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setOpen(false)}>
        <View style={[styles.sheet, { backgroundColor: theme.colors.background }]}>
          <View style={[styles.sheetHeader, { borderBottomColor: theme.colors.border }]}>
            <Text style={[styles.sheetTitle, { color: theme.colors.text }]}>
              {t('browse.chooseChapter')}
            </Text>
            <Pressable
              onPress={() => setOpen(false)}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel={t('browse.closePicker')}>
              <Text style={[styles.sheetClose, { color: theme.colors.textSecondary }]}>✕</Text>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={[styles.sheetList, { paddingBottom: insets.bottom + 24 }]}>
            {rows.map(row => {
              const active = selected === row.number;
              const empty = row.count === 0;
              return (
                <TouchableOpacity
                  key={row.number ?? 'all'}
                  onPress={() => choose(row.number)}
                  style={[
                    styles.sheetRow,
                    {
                      backgroundColor: active ? theme.colors.surfaceAlt : theme.colors.background,
                      borderColor: active ? theme.colors.primary : theme.colors.border,
                    },
                  ]}>
                  <View
                    style={[
                      styles.sheetNum,
                      {
                        backgroundColor: active ? theme.colors.primary : theme.colors.surface,
                        borderColor: theme.colors.border,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.sheetNumText,
                        { color: active ? theme.colors.onPrimary : theme.colors.text },
                      ]}>
                      {row.number ?? 'ॐ'}
                    </Text>
                  </View>
                  <View style={styles.sheetCopy}>
                    <Text
                      style={[
                        styles.sheetName,
                        { color: empty ? theme.colors.textSecondary : theme.colors.text },
                      ]}>
                      {row.name}
                    </Text>
                    {row.count === null ? null : empty ? (
                      <Text style={[styles.sheetMeta, { color: theme.colors.textLight }]}>
                        {t('browse.chapterComingSoon')}
                      </Text>
                    ) : (
                      <Text style={[styles.sheetMeta, { color: theme.colors.textSecondary }]}>
                        {t('browse.verseCount', { count: row.count })}
                      </Text>
                    )}
                  </View>
                  {active ? (
                    <Text style={[styles.sheetTick, { color: theme.colors.primary }]}>✓</Text>
                  ) : null}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 8,
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  selectorNumWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  selectorNum: {
    fontSize: 14,
    fontWeight: '700',
  },
  selectorCopy: {
    flex: 1,
  },
  selectorHint: {
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  selectorTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  chevron: {
    fontSize: 16,
    marginLeft: 8,
  },
  sheet: {
    flex: 1,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  sheetClose: {
    fontSize: 18,
    fontWeight: '600',
  },
  sheetList: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  sheetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  sheetNum: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  sheetNumText: {
    fontSize: 14,
    fontWeight: '700',
  },
  sheetCopy: {
    flex: 1,
  },
  sheetName: {
    fontSize: 16,
    fontWeight: '600',
  },
  sheetMeta: {
    fontSize: 12,
    marginTop: 2,
  },
  sheetTick: {
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
});
