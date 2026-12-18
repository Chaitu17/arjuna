import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageKeys } from '../services/storage';

interface FavoritesState {
  /** Set of favourited quote ids (stored as an array for JSON persistence). */
  ids: string[];
  isFavorite: (quoteId: string) => boolean;
  toggle: (quoteId: string) => void;
  add: (quoteId: string) => void;
  remove: (quoteId: string) => void;
}

/**
 * Favourite quote ids only. User state is intentionally decoupled from the
 * `Quote` entity so content and preferences evolve independently and this
 * store can later sync with a backend `/favourites` endpoint.
 */
export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      isFavorite: quoteId => get().ids.includes(quoteId),
      add: quoteId =>
        set(state => (state.ids.includes(quoteId) ? state : { ids: [...state.ids, quoteId] })),
      remove: quoteId => set(state => ({ ids: state.ids.filter(id => id !== quoteId) })),
      toggle: quoteId =>
        set(state =>
          state.ids.includes(quoteId)
            ? { ids: state.ids.filter(id => id !== quoteId) }
            : { ids: [...state.ids, quoteId] },
        ),
    }),
    {
      name: StorageKeys.favorites,
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
