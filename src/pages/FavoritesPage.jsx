/**
 * FavoritesPage - saved movies with remove option
 */
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useFavoritesStore } from '../store/useStore';
import MovieCard from '../components/MovieCard';
import { useScrollToTop } from '../hooks/useScrollToTop';

const FavoritesPage = () => {
  useScrollToTop();
  const { favorites, removeFavorite, clearFavorites } = useFavoritesStore();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleClearAll = () => {
    clearFavorites();
    setShowConfirm(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-red-400 text-xs font-semibold tracking-widest uppercase mb-2">
              ❤️ My Collection
            </p>
            <h1 className="font-outfit font-black text-4xl text-white">
              Favorites
            </h1>
            <p className="text-gray-500 text-sm mt-2">
              {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'} saved
            </p>
          </div>

          {favorites.length > 0 && (
            <div>
              {!showConfirm ? (
                <button
                  onClick={() => setShowConfirm(true)}
                  className="text-sm text-gray-500 hover:text-red-400 transition-colors flex items-center gap-2 px-4 py-2 rounded-xl glass-card"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Clear All
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-sm text-gray-400">Are you sure?</span>
                  <button
                    onClick={handleClearAll}
                    className="text-sm text-red-400 hover:text-red-300 px-3 py-1.5 rounded-lg
                      bg-red-500/10 border border-red-500/20 transition-all font-medium"
                  >
                    Yes, clear
                  </button>
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="text-sm text-gray-500 hover:text-white px-3 py-1.5 rounded-lg
                      glass-card transition-all"
                  >
                    Cancel
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>

        {/* Empty state */}
        {favorites.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="text-8xl mb-6"
            >
              🍿
            </motion.div>
            <h2 className="font-outfit font-bold text-2xl text-white mb-3">
              No Favorites Yet
            </h2>
            <p className="text-gray-400 text-sm max-w-sm leading-relaxed mb-8">
              Start exploring movies and tap the heart icon to save them here for quick access.
            </p>
            <Link
              to="/"
              className="btn-cinered text-white px-8 py-3 rounded-xl font-semibold inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Explore Movies
            </Link>
          </motion.div>
        )}

        {/* Favorites grid with AnimatePresence for removal animation */}
        {favorites.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            <AnimatePresence mode="popLayout">
              {favorites.map((movie, index) => (
                <motion.div
                  key={movie.imdbID}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <MovieCard movie={movie} index={index} />
                  {/* Remove button below card */}
                  <button
                    onClick={() => removeFavorite(movie.imdbID)}
                    className="w-full mt-1 text-xs text-gray-600 hover:text-red-400 py-1
                      transition-colors text-center group flex items-center justify-center gap-1"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Remove
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
