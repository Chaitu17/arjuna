import AsyncStorage from '@react-native-async-storage/async-storage';
import { logger } from '../utils/logger';

/**
 * Thin, typed wrapper around AsyncStorage.
 *
 * Isolating persistence behind one module keeps the storage engine swappable
 * (e.g. MMKV later) and centralises JSON (de)serialisation and error handling
 * so callers never deal with raw strings or unhandled rejections.
 */
export const storage = {
  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw == null ? null : (JSON.parse(raw) as T);
    } catch (error) {
      logger.error(`storage.get failed for "${key}"`, error);
      return null;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      logger.error(`storage.set failed for "${key}"`, error);
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      logger.error(`storage.remove failed for "${key}"`, error);
    }
  },
};

/** Namespaced storage keys, kept in one place to avoid collisions/typos. */
export const StorageKeys = {
  settings: 'arjuna.settings',
  favorites: 'arjuna.favorites',
  dailyQuote: 'arjuna.dailyQuote',
  /** Local date key of the last day the full opening sequence was played. */
  openingShown: 'arjuna.openingShown',
} as const;
