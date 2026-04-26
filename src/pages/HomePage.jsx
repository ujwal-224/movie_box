/**
 * HomePage – cinematic hero + industry tabs + movie grid
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import { getByIndustry, INDUSTRIES, CATEGORY_EMOJI } from '../services/movieApi';
import { POSTER_FALLBACK } from '../utils/helpers';
import { useScrollToTop } from '../hooks/useScrollToTop';

/* ── Industry flag/emoji map ─────────────────────────────────────────────── */
const INDUSTRY_META = {
  All:       { label: 'All Films',  icon: '🎬' },
  Hollywood: { label: 'Hollywood',  icon: '🌎' },
  Bollywood: { label: 'Bollywood',  icon: '🇮🇳' },
  Tollywood: { label: 'Tollywood',  icon: '🎭' },
  Tamil:     { label: 'Tamil',      icon: '🌟' },
};

/* ── Movie card ─────────────────────────────────────────────────────────── */
const MovieCard = ({ movie, index }) => {
  const [imgErr, setImgErr] = useState(false);
  const poster = imgErr ? POSTER_FALLBACK : movie.Poster;
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: (index % 5) * 0.06 }}
      className="group cursor-pointer"
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
    >
      <div
        className="relative overflow-hidden rounded-xl bg-dark-700 mb-3 transition-all duration-300
          group-hover:scale-[1.03] group-hover:shadow-[0_16px_40px_rgba(0,0,0,0.7)]
          group-hover:ring-1 group-hover:ring-red-500/30"
        style={{ aspectRatio: '2/3' }}
      >
        <img
          src={poster}
          alt={movie.Title}
          onError={() => setImgErr(true)}
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent
          opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Category badge */}
        <span className="absolute top-2 left-2 text-xs font-bold px-2 py-1 rounded-full
          bg-black/60 text-white backdrop-blur-sm">
          {CATEGORY_EMOJI[movie.Category] || '🎬'} {movie.Category}
        </span>

        {/* Watch Now overlay */}
        <div className="absolute inset-0 flex items-center justify-center
          opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex items-center gap-2 bg-red-600 text-white text-sm font-bold
            px-4 py-2 rounded-full shadow-lg shadow-red-900/50 translate-y-2
            group-hover:translate-y-0 transition-transform duration-300">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch Now
          </div>
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-3
          translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
          transition-all duration-300">
          <p className="text-white font-semibold text-sm line-clamp-2 leading-tight">
            {movie.Title}
          </p>
          <p className="text-gray-400 text-xs mt-0.5">
            {movie.Year} · {movie.Language}
          </p>
        </div>
      </div>

      <h3 className="text-white/80 text-sm font-medium line-clamp-1 group-hover:text-white transition-colors">
        {movie.Title}
      </h3>
      <p className="text-gray-500 text-xs mt-0.5">{movie.Year} · {movie.Industry}</p>
    </motion.div>
  );
};

/* ── Main page ──────────────────────────────────────────────────────────── */
const HomePage = () => {
  useScrollToTop();
  const [activeTab, setActiveTab] = useState('All');
  const movies = getByIndustry(activeTab);

  return (
    <div className="min-h-screen">

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: '70vh' }}>

        {/* BG gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(229,9,20,0.12) 0%, transparent 70%)' }} />

        {/* Content */}
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card mb-6 text-xs font-medium text-gray-300"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            20 hand-picked films across 4 industries
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-outfit font-black text-5xl sm:text-6xl md:text-7xl text-white mb-4 leading-tight"
          >
            Your Personal
            <br />
            <span className="gradient-text">Cinema Library</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-lg mb-8 max-w-xl mx-auto"
          >
            Hollywood · Bollywood · Tollywood · Tamil — all in one place.
            Click any movie to watch instantly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-xl mx-auto"
          >
            <SearchBar large placeholder="Search by title, genre, language..." />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-white/40" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Industry Tabs + Grid ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">

        {/* Tabs */}
        <div className="flex items-center gap-2 flex-wrap mb-8">
          {INDUSTRIES.map((ind) => {
            const meta = INDUSTRY_META[ind];
            const isActive = activeTab === ind;
            return (
              <button
                key={ind}
                onClick={() => setActiveTab(ind)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold
                  transition-all duration-200
                  ${isActive
                    ? 'bg-red-600 text-white shadow-lg shadow-red-900/40'
                    : 'glass-card text-gray-400 hover:text-white hover:border-red-500/30'
                  }`}
              >
                <span>{meta.icon}</span>
                {meta.label}
              </button>
            );
          })}

          <span className="ml-auto text-gray-600 text-sm">
            {movies.length} film{movies.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
          >
            {movies.map((movie, index) => (
              <MovieCard key={movie.imdbID} movie={movie} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ── Stats bar ───────────────────────────────────────────────────── */}
      <section className="border-t border-white/5 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { value: '20', label: 'Movies' },
              { value: '4',  label: 'Industries' },
              { value: '5',  label: 'Genres' },
              { value: '4',  label: 'Languages' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-5 rounded-2xl"
              >
                <div className="font-outfit font-black text-3xl gradient-text mb-1">{s.value}</div>
                <div className="text-gray-500 text-sm">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
