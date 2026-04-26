/**
 * SignInPage - Cinema+ auth page with real localStorage authentication
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { signIn, requestPasswordReset } from '../auth/localAuth';

/* ── SVG Icons ────────────────────────────────────────────────────────────── */
const EyeOpen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const EyeClosed = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
  </svg>
);

/* ── Forgot-password modal ─────────────────────────────────────────────────── */
const ForgotModal = ({ onClose }) => {
  const [email, setEmail]     = useState('');
  const [state, setState]     = useState('idle'); // idle | sent | notfound
  const [error, setError]     = useState('');

  const handleReset = (ev) => {
    ev.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Enter a valid email address');
      return;
    }
    const found = requestPasswordReset(email);
    setState(found ? 'sent' : 'notfound');
  };

  return (
    <div className="auth-modal-backdrop" onClick={onClose}>
      <motion.div
        className="auth-modal"
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="auth-modal-close" onClick={onClose} aria-label="Close">✕</button>
        <h2 className="auth-modal-title">Reset Password</h2>

        {state === 'sent' ? (
          <div className="auth-modal-success">
            <span className="auth-modal-icon">✅</span>
            <p>If <strong>{email}</strong> is registered, a reset link has been sent.</p>
            <button className="auth-btn-primary" style={{ marginTop: 16 }} onClick={onClose}>
              Back to Sign In
            </button>
          </div>
        ) : (
          <form onSubmit={handleReset} noValidate className="auth-form">
            <div className="auth-field">
              <label className="auth-label" htmlFor="fp-email">EMAIL ADDRESS</label>
              <input
                id="fp-email"
                type="email"
                className={`auth-input${error ? ' auth-input--error' : ''}`}
                placeholder="email@example.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); setState('idle'); }}
                autoComplete="email"
                autoFocus
              />
              {error    && <span className="auth-error">{error}</span>}
              {state === 'notfound' && (
                <span className="auth-error">No account found with this email.</span>
              )}
            </div>
            <button type="submit" className="auth-btn-primary">Send Reset Link</button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

/* ── Main Page ─────────────────────────────────────────────────────────────── */
const SignInPage = ({ onSuccess }) => {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [errors, setErrors]   = useState({});
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showForgot, setShowForgot] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setAuthError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const user = signIn({ email: form.email, password: form.password });
      if (onSuccess) onSuccess(user);
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field) => (ev) => {
    setForm((p) => ({ ...p, [field]: ev.target.value }));
    setErrors((p) => ({ ...p, [field]: '' }));
    setAuthError('');
  };

  return (
    <div className="auth-page">
      {/* Header */}
      <header className="auth-header">
        <Link to="/signin" className="cinema-logo">CINEMA+</Link>
      </header>

      {/* Card */}
      <main className="auth-main">
        <motion.div
          className="auth-card"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to continue to CINEMA+</p>

          {/* Global auth error banner */}
          {authError && (
            <motion.div
              className="auth-banner auth-banner--error"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              ⚠️ {authError}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} noValidate className="auth-form">
            {/* Email */}
            <div className="auth-field">
              <label className="auth-label" htmlFor="si-email">EMAIL ADDRESS</label>
              <input
                id="si-email"
                type="email"
                className={`auth-input${errors.email ? ' auth-input--error' : ''}`}
                placeholder="email@example.com"
                value={form.email}
                onChange={handleChange('email')}
                autoComplete="email"
                autoFocus
              />
              {errors.email && <span className="auth-error">{errors.email}</span>}
            </div>

            {/* Password */}
            <div className="auth-field">
              <label className="auth-label" htmlFor="si-password">PASSWORD</label>
              <div className="auth-input-wrap">
                <input
                  id="si-password"
                  type={showPass ? 'text' : 'password'}
                  className={`auth-input${errors.password ? ' auth-input--error' : ''}`}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange('password')}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="auth-eye"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <EyeClosed /> : <EyeOpen />}
                </button>
              </div>
              {errors.password && <span className="auth-error">{errors.password}</span>}
            </div>

            {/* Forgot */}
            <div className="auth-forgot-row">
              <button
                type="button"
                className="auth-forgot"
                onClick={() => setShowForgot(true)}
              >
                Forgot password?
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="signin-submit"
              className="auth-btn-primary"
              disabled={loading}
            >
              {loading ? <span className="auth-spinner" /> : 'Sign In'}
            </button>
          </form>

          <p className="auth-switch">
            New to CINEMA+?{' '}
            <Link to="/signup" className="auth-switch-link">Create an account</Link>
          </p>
        </motion.div>
      </main>

      {/* Forgot password modal */}
      {showForgot && <ForgotModal onClose={() => setShowForgot(false)} />}

      {/* Footer */}
      <footer className="auth-footer">
        <p className="auth-footer-brand">CINEMA+</p>
        <nav className="auth-footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Help Center</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Us</a>
        </nav>
        <p className="auth-footer-copy">© 2024 CINEMA+. High-fidelity cinematic exploration.</p>
      </footer>
    </div>
  );
};

export default SignInPage;
