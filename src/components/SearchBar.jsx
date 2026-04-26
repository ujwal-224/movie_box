/**
 * SearchBar - debounced, animated search input
 */
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchStore } from '../store/useStore';

const SearchBar = ({ autoFocus = false, large = false, placeholder = 'Search for movies...' }) => {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const { query, setQuery } = useSearchStore();
  const [inputVal, setInputVal] = useState(query);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed) return;
    setQuery(trimmed);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    inputRef.current?.blur();
  };

  const handleClear = () => {
    setInputVal('');
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={`relative flex items-center rounded-2xl transition-all duration-300
          ${large ? 'h-16 text-lg' : 'h-12 text-sm'}
          ${focused
            ? 'ring-2 ring-red-500/50 shadow-[0_0_30px_rgba(229,9,20,0.15)]'
            : 'ring-1 ring-white/8 shadow-lg'
          }
          glass-card overflow-hidden`}
      >
        {/* Search icon */}
        <div className={`flex-shrink-0 pl-4 ${large ? 'pl-5' : 'pl-4'}`}>
          <motion.svg
            animate={{ scale: focused ? 1.1 : 1, color: focused ? '#e50914' : '#6b7280' }}
            transition={{ duration: 0.2 }}
            className={`${large ? 'w-6 h-6' : 'w-5 h-5'}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </motion.svg>
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          autoFocus={autoFocus}
          onChange={(e) => setInputVal(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className={`flex-1 bg-transparent text-white placeholder-gray-500 outline-none px-3
            ${large ? 'text-lg font-medium' : 'text-sm'}`}
        />

        {/* Clear button */}
        <AnimatePresence>
          {inputVal && (
            <motion.button
              key="clear"
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleClear}
              className="flex-shrink-0 mr-2 p-1.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Search button */}
        <button
          type="submit"
          className={`flex-shrink-0 btn-cinered text-white font-semibold rounded-xl mr-2
            ${large ? 'px-6 py-2.5 text-base' : 'px-4 py-2 text-sm'}`}
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
