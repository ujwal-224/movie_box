/**
 * CineScope - Zustand Global Store
 * Manages: search results, favorites, search state
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ─── Favorites Store (persisted to localStorage) ────────────────────────────
export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (movie) => {
        const exists = get().favorites.find((m) => m.imdbID === movie.imdbID);
        if (!exists) {
          set((state) => ({ favorites: [movie, ...state.favorites] }));
        }
      },

      removeFavorite: (imdbID) => {
        set((state) => ({
          favorites: state.favorites.filter((m) => m.imdbID !== imdbID),
        }));
      },

      isFavorite: (imdbID) => {
        return get().favorites.some((m) => m.imdbID === imdbID);
      },

      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: 'cinescope-favorites', // localStorage key
    }
  )
);

// ─── Search Store ────────────────────────────────────────────────────────────
export const useSearchStore = create((set) => ({
  query: '',
  results: [],
  totalResults: 0,
  currentPage: 1,
  loading: false,
  error: null,

  setQuery: (query) => set({ query }),
  setResults: (results, totalResults) => set({ results, totalResults }),
  appendResults: (results) =>
    set((state) => ({ results: [...state.results, ...results] })),
  setCurrentPage: (page) => set({ currentPage: page }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  resetSearch: () =>
    set({ query: '', results: [], totalResults: 0, currentPage: 1, error: null }),
}));
