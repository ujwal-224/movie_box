/**
 * MovieDetailsPage – detail view with Watch Now (YouTube) button
 */
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getMovieDetails, CATEGORY_EMOJI } from '../services/movieApi';
import FavoriteButton from '../components/FavoriteButton';
import { SkeletonDetails } from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { getGenres, getCast, POSTER_FALLBACK } from '../utils/helpers';
import { useScrollToTop } from '../hooks/useScrollToTop';

/* ── Star rating ────────────────────────────────────────────────────────── */
const StarRating = ({ rating }) => {
  const stars = Math.round(parseFloat(rating) / 2);
  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map((s) => (
        <svg key={s} className={`w-4 h-4 ${s <= stars ? 'text-yellow-400' : 'text-gray-700'}`}
          fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
      <span className="text-gray-400 text-sm ml-1">{rating}/10</span>
    </div>
  );
};

/* ── Info row ───────────────────────────────────────────────────────────── */
const InfoRow = ({ label, value }) => {
  if (!value || value === 'N/A') return null;
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 py-3 border-b border-white/5">
      <span className="text-gray-500 text-sm font-medium sm:w-28 flex-shrink-0">{label}</span>
      <span className="text-gray-200 text-sm leading-relaxed">{value}</span>
    </div>
  );
};

/* ── Page ───────────────────────────────────────────────────────────────── */
const MovieDetailsPage = () => {
  useScrollToTop();
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie]       = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [posterError, setPosterError] = useState(false);

  useEffect(() => {
    const fetch_ = async () => {
      setLoading(true); setError(null);
      try   { setMovie(await getMovieDetails(id)); }
      catch (e) { setError(e.message); }
      finally   { setLoading(false); }
    };
    fetch_();
  }, [id]);

  if (loading) return <SkeletonDetails />;
  if (error)   return <div className="pt-24"><ErrorMessage message={error} onRetry={() => window.location.reload()} /></div>;
  if (!movie)  return null;

  const poster  = posterError ? POSTER_FALLBACK : movie.Poster;
  const genres  = getGenres(movie.Genre);
  const cast    = getCast(movie.Actors);
  const movieForFav = { imdbID: movie.imdbID, Title: movie.Title, Year: movie.Year, Poster: movie.Poster, Type: movie.Type };

  const handleWatch = () => {
    if (movie.youtubeUrl) window.open(movie.youtubeUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen pb-20">

      {/* ── Blurred banner ────────────────────────────────────────────── */}
      <div className="relative w-full h-[420px] sm:h-[480px] overflow-hidden">
        <img src={poster} alt="" className="w-full h-full object-cover object-top scale-110 blur-md opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/50 to-dark-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-transparent to-transparent" />
      </div>

      {/* ── Content ───────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-72 relative z-10">

        {/* Back */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors group"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
          </svg>
          Back
        </motion.button>

        <div className="flex flex-col md:flex-row gap-8">

          {/* ── Poster ──────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0"
          >
            <div className="w-48 sm:w-56 md:w-64 rounded-2xl overflow-hidden shadow-[0_25px_50px_rgba(0,0,0,0.8)]
              ring-1 ring-white/10 mx-auto md:mx-0">
              <img
                src={poster}
                alt={movie.Title}
                onError={() => setPosterError(true)}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* ── Details ─────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex-1 pt-0 md:pt-4"
          >
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="text-xs font-bold tracking-widest uppercase text-red-400
                bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full">
                {movie.Industry}
              </span>
              <span className="text-xs font-bold tracking-widest uppercase text-orange-400
                bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full">
                {CATEGORY_EMOJI[movie.Category]} {movie.Category}
              </span>
              <span className="text-xs font-bold tracking-widest uppercase text-blue-400
                bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                {movie.Language}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-outfit font-black text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-3">
              {movie.Title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="text-gray-400 text-sm">{movie.Year}</span>
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <><span className="text-gray-700">•</span>
                <span className="text-gray-400 text-sm">{movie.Runtime}</span></>
              )}
              {movie.Rated && movie.Rated !== 'N/A' && (
                <><span className="text-gray-700">•</span>
                <span className="text-xs font-semibold text-gray-400 border border-gray-700 px-2 py-0.5 rounded">
                  {movie.Rated}
                </span></>
              )}
            </div>

            {/* Rating */}
            {movie.imdbRating && (
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-1.5 bg-yellow-400/10 border border-yellow-400/20 px-3 py-1.5 rounded-xl">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  <span className="text-yellow-400 font-bold text-lg">{movie.imdbRating}</span>
                  <span className="text-yellow-400/50 text-sm">/10</span>
                </div>
                <StarRating rating={movie.imdbRating} />
              </div>
            )}

            {/* Genre pills */}
            {genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {genres.map((g) => (
                  <span key={g} className="text-xs font-medium px-3 py-1.5 rounded-full glass-card text-gray-300">
                    {g}
                  </span>
                ))}
              </div>
            )}

            {/* Plot */}
            {movie.Plot && (
              <p className="text-gray-300 leading-relaxed text-sm md:text-base mb-6 max-w-2xl">
                {movie.Plot}
              </p>
            )}

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 mb-8">

              {/* ── WATCH NOW button ───────────────────────────────── */}
              <button
                onClick={handleWatch}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm
                  bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/40
                  transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
                Watch on YouTube
              </button>

              <FavoriteButton movie={movieForFav} />
            </div>
          </motion.div>
        </div>

        {/* ── Info table ──────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 grid md:grid-cols-2 gap-8"
        >
          {/* Cast & Crew */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="font-outfit font-bold text-lg text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-red-500 rounded-full" />
              Cast & Crew
            </h3>
            <InfoRow label="Director" value={movie.Director} />
            <InfoRow label="Actors"   value={movie.Actors} />
            {cast.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {cast.map((a) => (
                  <span key={a} className="text-xs text-gray-300 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full">
                    {a}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Movie details */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="font-outfit font-bold text-lg text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-red-500 rounded-full" />
              Movie Details
            </h3>
            <InfoRow label="Industry"  value={movie.Industry} />
            <InfoRow label="Language"  value={movie.Language} />
            <InfoRow label="Released"  value={movie.Released} />
            <InfoRow label="Country"   value={movie.Country} />
            <InfoRow label="Runtime"   value={movie.Runtime} />
            <InfoRow label="Rated"     value={movie.Rated} />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
