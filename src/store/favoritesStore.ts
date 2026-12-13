import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CryptoId } from '../types/crypto';

interface FavoritesState {
  favoriteIds: CryptoId[];
  toggleFavorite: (id: CryptoId) => void;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favoriteIds: [],
      toggleFavorite: (id) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(id)
            ? state.favoriteIds.filter((item) => item !== id)
            : [...state.favoriteIds, id]
        })),
      clearFavorites: () => set({ favoriteIds: [] })
    }),
    {
      name: 'pulso-abierto-favorites',
      partialize: (state) => ({ favoriteIds: state.favoriteIds })
    }
  )
);