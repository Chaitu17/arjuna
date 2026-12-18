import React, { createContext, useCallback, useEffect, useMemo } from 'react';
import { I18nManager } from 'react-native';
import { useSettingsStore } from '../store/settingsStore';
import { getLanguageMeta, type LanguageCode } from './types';
import { createTranslator, type TFunction } from './translate';

interface LocaleContextValue {
  language: LanguageCode;
  isRTL: boolean;
  t: TFunction;
  setLanguage: (language: LanguageCode) => void;
}

export const LocaleContext = createContext<LocaleContextValue | null>(null);

/**
 * Provides the active language, a memoized translator, and RTL wiring.
 *
 * The translator is recomputed only when the language changes. RTL layout is
 * applied through `I18nManager` so future right-to-left languages render
 * correctly (none of the initial eight are RTL, so this is a no-op today).
 */
export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const language = useSettingsStore(state => state.language);
  const setLanguageInStore = useSettingsStore(state => state.setLanguage);

  const isRTL = getLanguageMeta(language).isRTL;

  useEffect(() => {
    if (I18nManager.isRTL !== isRTL) {
      I18nManager.allowRTL(isRTL);
      I18nManager.forceRTL(isRTL);
      // A reload is required for RTL flips to fully apply; safe to skip for the
      // current LTR-only language set.
    }
  }, [isRTL]);

  const t = useMemo(() => createTranslator(language), [language]);

  const setLanguage = useCallback(
    (next: LanguageCode) => setLanguageInStore(next),
    [setLanguageInStore],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({ language, isRTL, t, setLanguage }),
    [language, isRTL, t, setLanguage],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};
