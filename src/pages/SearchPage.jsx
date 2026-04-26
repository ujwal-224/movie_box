/**
 * SearchPage - search results with pagination and debounce
 */
import { useEffect, useCallback, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import { SkeletonGrid } from '../components/Loader';
import ErrorMessage, { NoResults } from '../components/ErrorMessage';
import { useSearchStore } from '../store/useStore';
import { searchMovies } from '../services/movieApi';
import { useScrollToTop } from '../hooks/useScrollToTop';

const MOVIES_PER_PAGE = 20; // local library pages

const SearchPage = () => {
  useScrollToTop();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';

  const {
    query, setQuery,
    results, setResults, appendResults, totalResults,
    currentPage, setCurrentPage,
    loading, setLoading,
    error, setError,
  } = useSearchStore();

  // Track if we've already loaded this query+page combo
  const loadedRef = useRef({ query: '', page: 0 });

  // Fetch movies for a given query + page
  const fetchMovies = useCallback(async (q, page) => {
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const { movies, totalResults: total } = await searchMovies(q, page);
      if (page === 1) {
        setResults(movies, total);
      } else {
        appendResults(movies);
      }
      loadedRef.current = { query: q, page };
    } catch (err) {
      setError(err.message || 'Failed to fetch movies.');
      if (page === 1) setResults([], 0);
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setResults, appendResults]);

  // React to URL query param changes
  useEffect(() => {
    if (urlQuery && urlQuery !== query) {
      setQuery(urlQuery);
      setCurrentPage(1);
      fetchMovies(urlQuery, 1);
    } else if (urlQuery && urlQuery === query && results.length === 0 && !loading) {
      fetchMovies(urlQuery, 1);
    }
  }, [urlQuery]); // eslint-disable-line

  const totalPages = Math.ceil(totalResults / MOVIES_PER_PAGE);
  const hasMore = currentPage < totalPages;

  const loadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchMovies(query || urlQuery, nextPage);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Search bar */}
        <div className="max-w-2xl mb-10">
          <SearchBar autoFocus={!urlQuery} />
        </div>

        {/* Results header */}
        {(urlQuery || query) && !loading && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <p className="text-red-400 text-xs font-semibold tracking-widest uppercase mb-1">
                Search Results
              </p>
              <h2 className="font-outfit font-bold text-2xl text-white">
                "{urlQuery || query}"
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {totalResults.toLocaleString()} movies found
              </p>
            </div>
          </motion.div>
        )}

        {/* Empty state — no query */}
        {!urlQuery && !query && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="text-8xl mb-6">🔍</div>
            <h2 className="font-outfit font-bold text-3xl text-white mb-3">
              Find Your Movie
            </h2>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Type a title, genre, language, or industry name to search our curated movie collection.
            </p>
          </motion.div>
        )}

        {/* Loading skeleton */}
        {loading && results.length === 0 && <SkeletonGrid count={10} />}

        {/* Error */}
        {error && results.length === 0 && (
          <ErrorMessage
            message={error}
            onRetry={() => fetchMovies(urlQuery || query, 1)}
          />
        )}

        {/* No results */}
        {!loading && !error && results.length === 0 && (urlQuery || query) && (
          <NoResults query={urlQuery || query} />
        )}

        {/* Results grid */}
        {results.length > 0 && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {results.map((movie, index) => (
                <MovieCard key={`${movie.imdbID}-${index}`} movie={movie} index={index % 10} />
              ))}
            </div>

            {/* Load more skeleton */}
            {loading && results.length > 0 && (
              <div className="mt-8">
                <SkeletonGrid count={5} />
              </div>
            )}

            {/* Pagination — Load more button */}
            {hasMore && !loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-center mt-12"
              >
                <button
                  onClick={loadMore}
                  className="btn-cinered text-white px-8 py-3 rounded-xl font-semibold
                    flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  Load More ({results.length} / {totalResults.toLocaleString()})
                </button>
              </motion.div>
            )}

            {/* End of results */}
            {!hasMore && results.length > 0 && !loading && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-600 text-sm mt-12"
              >
                You've seen all {totalResults.toLocaleString()} results for "{urlQuery || query}"
              </motion.p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
