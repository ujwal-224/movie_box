/**
 * MovieCard - responsive card with hover effects, skeleton loader state
 */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { POSTER_FALLBACK } from '../utils/helpers';
import FavoriteButton from './FavoriteButton';

const MovieCard = ({ movie, index = 0 }) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const posterSrc = !movie.Poster || movie.Poster === 'N/A' || imgError
    ? POSTER_FALLBACK
    : movie.Poster;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
      className="group relative"
    >
      <Link to={`/movie/${movie.imdbID}`} className="block">
        <div className="relative overflow-hidden rounded-2xl bg-dark-700 card-shine
          transition-all duration-400 ease-out
          group-hover:scale-[1.03] group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.7)]
          group-hover:ring-1 group-hover:ring-white/10"
          style={{ aspectRatio: '2/3' }}
        >
          {/* Skeleton loader */}
          {!imgLoaded && !imgError && (
            <div className="absolute inset-0 skeleton rounded-2xl" />
          )}

          {/* Poster image */}
          <img
            src={posterSrc}
            alt={movie.Title}
            onLoad={() => setImgLoaded(true)}
            onError={() => { setImgError(true); setImgLoaded(true); }}
            className={`w-full h-full object-cover transition-all duration-500
              ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 movie-card-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Content on hover */}
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0
            group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <h3 className="text-white font-semibold text-sm leading-tight line-clamp-2 mb-1">
              {movie.Title}
            </h3>
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-xs font-medium">{movie.Year}</span>
              <span className="text-xs text-gray-500 bg-white/10 px-2 py-0.5 rounded-full">
                {movie.Type || 'movie'}
              </span>
            </div>
          </div>

          {/* Top labels */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
            {/* Year badge */}
            <span className="text-xs font-semibold text-white/80 bg-black/60 backdrop-blur-sm
              px-2 py-1 rounded-lg leading-none">
              {movie.Year}
            </span>

            {/* Favorite button */}
            <FavoriteButton movie={movie} compact />
          </div>
        </div>

        {/* Title below card */}
        <div className="mt-3 px-1">
          <h3 className="text-white/90 font-medium text-sm leading-tight line-clamp-1
            group-hover:text-white transition-colors">
            {movie.Title}
          </h3>
        </div>
      </Link>
    </motion.div>
  );
};

export default MovieCard;
