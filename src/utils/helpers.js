/**
 * Utility helpers for CineScope
 */

// Format large numbers with commas
export const formatNumber = (num) => {
  if (!num || num === 'N/A') return 'N/A';
  return Number(num).toLocaleString();
};

// Get IMDb rating as percentage (for star rating display)
export const getRatingPercent = (rating) => {
  if (!rating || rating === 'N/A') return 0;
  return (parseFloat(rating) / 10) * 100;
};

// Get star count out of 5 from IMDb rating
export const getStars = (rating) => {
  if (!rating || rating === 'N/A') return 0;
  return Math.round(parseFloat(rating) / 2);
};

// Fallback poster image
export const POSTER_FALLBACK =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgZmlsbD0iIzFhMWEyNCIvPjx0ZXh0IHg9IjUwJSIgeT0iNDUlIiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iNDgiIGZpbGw9IiMzZTNlNTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPvCfjrY8L3RleHQ+PHRleHQgeD0iNTAlIiB5PSI2MCUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzNlM2U1MiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Tm8gUG9zdGVyPC90ZXh0Pjwvc3ZnPg==';

// Truncate text
export const truncate = (text, maxLength = 100) => {
  if (!text || text === 'N/A') return 'N/A';
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
};

// Get genre tags array
export const getGenres = (genreString) => {
  if (!genreString || genreString === 'N/A') return [];
  return genreString.split(',').map((g) => g.trim());
};

// Get cast array (first 4 actors)
export const getCast = (actorsString) => {
  if (!actorsString || actorsString === 'N/A') return [];
  return actorsString
    .split(',')
    .map((a) => a.trim())
    .slice(0, 4);
};
