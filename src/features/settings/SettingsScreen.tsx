import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme';
import { useTranslation } from '../../i18n';
import { config } from '../../config';
import { useSettingsStore, type ThemeMode } from '../../store/settingsStore';
import { LanguageSelector } from '../../components/LanguageSelector';
import type { StringKey } from '../../i18n';

const THEME_OPTIONS: { mode: ThemeMode; labelKey: StringKey }[] = [
  { mode: 'light', labelKey: 'settings.theme.light' },
  { mode: 'dark', labelKey: 'settings.theme.dark' },
  { mode: 'system', labelKey: 'settings.theme.system' },
];

export const SettingsScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const themeMode = useSettingsStore(state => state.themeMode);
  const setThemeMode = useSettingsStore(state => state.setThemeMode);

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}>
      {/* Language */}
      <Section title={t('settings.languageSection')}>
        <Text style={[styles.hint, { color: theme.colors.textSecondary }]}>
          {t('settings.languageHint')}
        </Text>
        <LanguageSelector variant="wrap" />
      </Section>

      {/* Appearance */}
      {config.featureFlags.themeSwitching ? (
        <Section title={t('settings.appearance')}>
          <View style={styles.segment}>
            {THEME_OPTIONS.map(({ mode, labelKey }) => {
              const active = themeMode === mode;
              return (
                <TouchableOpacity
                  key={mode}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => setThemeMode(mode)}
                  style={[
                    styles.segmentItem,
                    {
                      backgroundColor: active ? theme.colors.primary : theme.colors.surface,
                      borderColor: theme.colors.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.segmentText,
                      {
                        color: active ? theme.colors.onPrimary : theme.colors.text,
                      },
                    ]}>
                    {t(labelKey)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Section>
      ) : null}

      {/* About */}
      <Section title={t('settings.about')}>
        <View
          style={[
            styles.aboutCard,
            theme.shadows.small,
            { backgroundColor: theme.colors.surface },
          ]}>
          <Text style={[styles.appName, { color: theme.colors.primary }]}>{config.appName}</Text>
          <Text style={[styles.tagline, { color: theme.colors.textSecondary }]}>
            {t('settings.tagline')}
          </Text>
          <Text style={[styles.version, { color: theme.colors.textLight }]}>
            {t('settings.version', { version: config.version })}
          </Text>
        </View>
      </Section>

      <Section title={t('settings.appInfo')}>
        <Text style={[styles.body, { color: theme.colors.text }]}>{t('settings.appInfoText')}</Text>
      </Section>

      <Section title={t('settings.aboutQuotes')}>
        <Text style={[styles.body, { color: theme.colors.text }]}>
          {t('settings.aboutQuotesText')}
        </Text>
      </Section>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: theme.colors.textLight }]}>
          {t('settings.footer')}
        </Text>
        <Text style={[styles.om, { color: theme.colors.accent }]}>ॐ</Text>
      </View>
    </ScrollView>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const theme = useTheme();
  return (
    <View style={[styles.section, { borderBottomColor: theme.colors.border }]}>
      <Text style={[styles.sectionTitle, { color: theme.colors.primary }]}>{title}</Text>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 24,
  },
  section: {
    marginBottom: 28,
    paddingBottom: 20,
    borderBottomWidth: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  hint: {
    fontSize: 13,
    marginBottom: 12,
  },
  segment: {
    flexDirection: 'row',
    gap: 8,
  },
  segmentItem: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  segmentText: {
    fontWeight: '600',
  },
  aboutCard: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 14,
    marginTop: 6,
    fontStyle: 'italic',
  },
  version: {
    fontSize: 12,
    marginTop: 8,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  footer: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  footerText: {
    fontSize: 13,
  },
  om: {
    fontSize: 28,
    marginTop: 12,
  },
});
