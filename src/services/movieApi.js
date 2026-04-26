/**
 * movieApi.js – Local movie library (no external API needed)
 * All data comes from src/data/movies.json
 * To add movies: edit movies.json following the same schema.
 */
import movies from '../data/movies.json';

const PAGE_SIZE = 10;

/* ── Search by title / genre / director / actors / industry / category ──── */
export const searchMovies = async (query, page = 1) => {
  const q = query.toLowerCase().trim();
  const filtered = movies.filter((m) =>
    m.Title.toLowerCase().includes(q)    ||
    m.Genre.toLowerCase().includes(q)    ||
    m.Director.toLowerCase().includes(q) ||
    m.Actors.toLowerCase().includes(q)   ||
    m.Industry.toLowerCase().includes(q) ||
    m.Category.toLowerCase().includes(q) ||
    m.Language.toLowerCase().includes(q)
  );

  if (filtered.length === 0) throw new Error(`No movies found for "${query}"`);

  const start     = (page - 1) * PAGE_SIZE;
  const paginated = filtered.slice(start, start + PAGE_SIZE);

  return { movies: paginated, totalResults: filtered.length };
};

/* ── Get single movie by id ─────────────────────────────────────────────── */
export const getMovieDetails = async (id) => {
  const movie = movies.find((m) => m.imdbID === id);
  if (!movie) throw new Error('Movie not found.');
  return movie;
};

/* ── All movies grouped by industry ────────────────────────────────────── */
export const getByIndustry = (industry) =>
  industry === 'All' ? movies : movies.filter((m) => m.Industry === industry);

/* ── Featured — first 8 for homepage grid ───────────────────────────────── */
export const FEATURED_MOVIES = movies.slice(0, 8);

/* ── All industry tabs ───────────────────────────────────────────────────── */
export const INDUSTRIES = ['All', 'Hollywood', 'Bollywood', 'Tollywood', 'Tamil'];

/* ── Category emoji map ─────────────────────────────────────────────────── */
export const CATEGORY_EMOJI = {
  Action:  '💥',
  Comedy:  '😂',
  RomCom:  '💕',
  Thriller:'🔪',
  Drama:   '🎭',
};
