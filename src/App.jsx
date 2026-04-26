/**
 * CineScope - App Root
 * Sign In is the entry point. After auth the user reaches the main app.
 */
import { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Loader from './components/Loader';
import { getSession, signOut as localSignOut } from './auth/localAuth';

// Lazy-loaded pages
const HomePage         = lazy(() => import('./pages/HomePage'));
const SearchPage       = lazy(() => import('./pages/SearchPage'));
const MovieDetailsPage = lazy(() => import('./pages/MovieDetailsPage'));
const FavoritesPage    = lazy(() => import('./pages/FavoritesPage'));
const NotFoundPage     = lazy(() => import('./pages/NotFoundPage'));
const SignInPage       = lazy(() => import('./pages/SignInPage'));
const SignUpPage       = lazy(() => import('./pages/SignUpPage'));

// Auth pages — no global Navbar on these routes
const AUTH_PATHS = ['/signin', '/signup'];

// Smooth page-transition wrapper
const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.3, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
);

// ── Route tree ────────────────────────────────────────────────────────────────
const AnimatedRoutes = ({ isAuthenticated, onAuthSuccess }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>

        {/* ── Auth pages ────────────────────────────────────────────── */}
        <Route
          path="/signin"
          element={
            isAuthenticated
              ? <Navigate to="/" replace />
              : (
                <Suspense fallback={<Loader />}>
                  <SignInPage onSuccess={onAuthSuccess} />
                </Suspense>
              )
          }
        />
        <Route
          path="/signup"
          element={
            isAuthenticated
              ? <Navigate to="/" replace />
              : (
                <Suspense fallback={<Loader />}>
                  <SignUpPage onSuccess={onAuthSuccess} />
                </Suspense>
              )
          }
        />

        {/* ── Protected app pages ───────────────────────────────────── */}
        <Route
          path="/"
          element={
            !isAuthenticated
              ? <Navigate to="/signin" replace />
              : (
                <PageTransition>
                  <Suspense fallback={<Loader />}><HomePage /></Suspense>
                </PageTransition>
              )
          }
        />
        <Route
          path="/search"
          element={
            !isAuthenticated
              ? <Navigate to="/signin" replace />
              : (
                <PageTransition>
                  <Suspense fallback={<Loader />}><SearchPage /></Suspense>
                </PageTransition>
              )
          }
        />
        <Route
          path="/movie/:id"
          element={
            !isAuthenticated
              ? <Navigate to="/signin" replace />
              : (
                <PageTransition>
                  <Suspense fallback={<Loader />}><MovieDetailsPage /></Suspense>
                </PageTransition>
              )
          }
        />
        <Route
          path="/favorites"
          element={
            !isAuthenticated
              ? <Navigate to="/signin" replace />
              : (
                <PageTransition>
                  <Suspense fallback={<Loader />}><FavoritesPage /></Suspense>
                </PageTransition>
              )
          }
        />

        {/* ── 404 ───────────────────────────────────────────────────── */}
        <Route
          path="*"
          element={
            <PageTransition>
              <Suspense fallback={<Loader />}><NotFoundPage /></Suspense>
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

// ── Shell — shows/hides Navbar based on route ─────────────────────────────────
const AppShell = ({ isAuthenticated, currentUser, onAuthSuccess, onSignOut }) => {
  const location = useLocation();
  const isAuthPage = AUTH_PATHS.some((p) => location.pathname.startsWith(p));

  return (
    <div className="min-h-screen bg-dark-900 text-white">
      {!isAuthPage && isAuthenticated && (
        <Navbar onSignOut={onSignOut} currentUser={currentUser} />
      )}
      <main>
        <AnimatedRoutes
          isAuthenticated={isAuthenticated}
          onAuthSuccess={onAuthSuccess}
        />
      </main>
      {!isAuthPage && <ScrollToTop />}
    </div>
  );
};

// ── Root ────────────────────────────────────────────────────────────────────────────────
const App = () => {
  // Initialise from real localStorage session
  const [currentUser, setCurrentUser] = useState(() => getSession());

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);   // user object saved by localAuth automatically
  };

  const handleSignOut = () => {
    localSignOut();
    setCurrentUser(null);
  };

  const isAuthenticated = !!currentUser;

  return (
    <BrowserRouter>
      <AppShell
        isAuthenticated={isAuthenticated}
        currentUser={currentUser}
        onAuthSuccess={handleAuthSuccess}
        onSignOut={handleSignOut}
      />
    </BrowserRouter>
  );
};

export default App;
