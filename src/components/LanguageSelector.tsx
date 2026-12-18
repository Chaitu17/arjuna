import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import { LANGUAGES, useTranslation } from '../i18n';
import { useTheme } from '../theme';

interface Props {
  /** Horizontal scrolling chips (compact) vs wrapped grid (settings). */
  variant?: 'chips' | 'wrap';
}

/**
 * Language picker driven entirely by the i18n `LANGUAGES` registry, so adding a
 * language automatically surfaces here with no edits. Shared between the daily
 * quote screen (quick switch) and settings.
 */
export const LanguageSelector: React.FC<Props> = ({ variant = 'chips' }) => {
  const { language, setLanguage } = useTranslation();
  const theme = useTheme();

  const renderChip = (code: (typeof LANGUAGES)[number]['code']) => {
    const meta = LANGUAGES.find(l => l.code === code)!;
    const active = language === code;
    return (
      <TouchableOpacity
        key={code}
        accessibilityRole="button"
        accessibilityLabel={meta.label}
        accessibilityState={{ selected: active }}
        onPress={() => setLanguage(code)}
        style={[
          styles.chip,
          {
            backgroundColor: active ? theme.colors.primary : theme.colors.surfaceAlt,
            borderColor: active ? theme.colors.primary : theme.colors.border,
          },
        ]}>
        <Text
          numberOfLines={1}
          style={[
            styles.chipText,
            {
              color: active ? theme.colors.onPrimary : theme.colors.text,
            },
          ]}>
          {meta.nativeLabel}
        </Text>
      </TouchableOpacity>
    );
  };

  if (variant === 'wrap') {
    return <View style={styles.wrap}>{LANGUAGES.map(l => renderChip(l.code))}</View>;
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}>
      {LANGUAGES.map(l => renderChip(l.code))}
    </ScrollView>
  );
};

/** Fixed chip height; the pill radius is derived from it. */
const CHIP_HEIGHT = 36;

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    // Fixed height + derived radius keeps geometry stable across selection;
    // marginRight/Bottom instead of `gap`, which is unreliable in RN 0.73.
    height: CHIP_HEIGHT,
    borderRadius: CHIP_HEIGHT / 2,
    paddingHorizontal: 16,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
