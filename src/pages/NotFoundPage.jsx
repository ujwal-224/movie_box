/**
 * NotFoundPage - 404
 */
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFoundPage = () => (
  <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    >
      <div className="text-9xl font-outfit font-black gradient-text mb-4">404</div>
      <h1 className="text-3xl font-bold text-white mb-4">Scene Not Found</h1>
      <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
        The page you're looking for has rolled credits. Let's get you back to the main feature.
      </p>
      <Link
        to="/"
        className="btn-cinered text-white px-8 py-3 rounded-xl font-semibold inline-flex items-center gap-2"
      >
        Back to Home
      </Link>
    </motion.div>
  </div>
);

export default NotFoundPage;
