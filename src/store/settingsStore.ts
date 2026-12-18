import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageKeys } from '../services/storage';
import { DEFAULT_LANGUAGE, type LanguageCode } from '../i18n/types';

export type ThemeMode = 'light' | 'dark' | 'system';

interface SettingsState {
  language: LanguageCode;
  themeMode: ThemeMode;
  setLanguage: (language: LanguageCode) => void;
  setThemeMode: (mode: ThemeMode) => void;
}

/**
 * User preferences (locale + theme). Only these small, user-owned values are
 * persisted — never the quote content, which is static/local data owned by the
 * quote layer. This keeps AsyncStorage lean and avoids duplicating a source of
 * truth.
 */
export const useSettingsStore = create<SettingsState>()(
  persist(
    set => ({
      language: DEFAULT_LANGUAGE,
      themeMode: 'system',
      setLanguage: language => set({ language }),
      setThemeMode: themeMode => set({ themeMode }),
    }),
    {
      name: StorageKeys.settings,
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
