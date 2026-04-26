/**
 * FavoriteButton - bookmark/heart toggle with animation
 */
import { motion, AnimatePresence } from 'framer-motion';
import { useFavoritesStore } from '../store/useStore';

const FavoriteButton = ({ movie, compact = false }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavoritesStore();
  const fav = isFavorite(movie.imdbID);

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (fav) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite(movie);
    }
  };

  if (compact) {
    return (
      <motion.button
        onClick={handleToggle}
        whileTap={{ scale: 0.8 }}
        className={`p-1.5 rounded-full backdrop-blur-sm transition-all duration-200
          ${fav
            ? 'bg-red-600/80 text-white shadow-[0_0_12px_rgba(229,9,20,0.5)]'
            : 'bg-black/50 text-gray-300 hover:bg-red-600/60 hover:text-white'
          }`}
        title={fav ? 'Remove from favorites' : 'Add to favorites'}
      >
        <AnimatePresence mode="wait">
          <motion.svg
            key={fav ? 'filled' : 'empty'}
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 15 }}
            transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            className="w-4 h-4"
            fill={fav ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </motion.svg>
        </AnimatePresence>
      </motion.button>
    );
  }

  // Full size button (for details page)
  return (
    <motion.button
      onClick={handleToggle}
      whileTap={{ scale: 0.93 }}
      className={`flex items-center gap-2.5 px-6 py-3 rounded-xl font-semibold text-sm
        transition-all duration-300 shadow-lg
        ${fav
          ? 'bg-red-600 text-white shadow-red-500/30 hover:bg-red-700'
          : 'glass-card text-white hover:bg-red-600/20 hover:border-red-500/40'
        }`}
    >
      <AnimatePresence mode="wait">
        <motion.svg
          key={fav ? 'filled' : 'empty'}
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="w-5 h-5"
          fill={fav ? 'currentColor' : 'none'}
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </motion.svg>
      </AnimatePresence>
      {fav ? 'Remove from Favorites' : 'Add to Favorites'}
    </motion.button>
  );
};

export default FavoriteButton;
