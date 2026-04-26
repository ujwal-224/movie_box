/**
 * ErrorMessage - friendly error display
 */
import { motion } from 'framer-motion';

const ErrorMessage = ({ message, onRetry }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex flex-col items-center justify-center py-20 px-4 text-center"
  >
    <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20
      flex items-center justify-center mb-6">
      <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
        />
      </svg>
    </div>
    <h3 className="text-white text-xl font-semibold mb-2">Oops! Something went wrong</h3>
    <p className="text-gray-400 text-sm max-w-sm mb-6 leading-relaxed">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="btn-cinered text-white px-6 py-2.5 rounded-xl font-semibold text-sm"
      >
        Try Again
      </button>
    )}
  </motion.div>
);

// No results found state
export const NoResults = ({ query }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center py-20 px-4 text-center"
  >
    <div className="text-7xl mb-6">🎬</div>
    <h3 className="text-white text-xl font-semibold mb-2">No movies found</h3>
    <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
      We couldn't find any movies matching <span className="text-white font-medium">"{query}"</span>.
      Try a different title or check your spelling.
    </p>
  </motion.div>
);

export default ErrorMessage;
