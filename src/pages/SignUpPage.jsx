/**
 * SignUpPage - Cinema+ registration with real localStorage auth
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { signUp } from '../auth/localAuth';

/* ── Icons ─────────────────────────────────────────────────────────────────── */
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

/* ── Password strength ─────────────────────────────────────────────────────── */
const getStrength = (pw) => {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 6)           s++;
  if (pw.length >= 10)          s++;
  if (/[A-Z]/.test(pw))        s++;
  if (/[0-9]/.test(pw))        s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
};
const strengthLabel = ['', 'Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
const strengthColor = ['', '#ef4444', '#f97316', '#eab308', '#22c55e', '#16a34a'];

/* ── Component ─────────────────────────────────────────────────────────────── */
const SignUpPage = ({ onSuccess }) => {
  const [form, setForm]       = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors]   = useState({});
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass]       = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const strength = getStrength(form.password);

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name = 'Full name is required';
    if (!form.email)        e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password)     e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (!form.confirm)      e.confirm = 'Please confirm your password';
    else if (form.confirm !== form.password) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setAuthError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const user = signUp({ name: form.name, email: form.email, password: form.password });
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
        <Link to="/signup" className="cinema-logo">CINEMA+</Link>
        <Link to="/signin" className="auth-header-link">Sign In</Link>
      </header>

      {/* Main */}
      <main className="auth-main auth-main--signup">
        {/* Hero text */}
        <motion.div
          className="signup-hero-text"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48 }}
        >
          <h1>Unlimited movies, TV shows,<br />and more</h1>
          <p>Create your free account and start watching today.</p>
        </motion.div>

        {/* Card */}
        <motion.div
          className="auth-card auth-card--signup"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.08, ease: 'easeOut' }}
        >
          {/* Global auth error */}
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

            {/* Full Name */}
            <div className="auth-field">
              <label className="auth-label" htmlFor="su-name">FULL NAME</label>
              <input
                id="su-name"
                type="text"
                className={`auth-input${errors.name ? ' auth-input--error' : ''}`}
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange('name')}
                autoComplete="name"
                autoFocus
              />
              {errors.name && <span className="auth-error">{errors.name}</span>}
            </div>

            {/* Email */}
            <div className="auth-field">
              <label className="auth-label" htmlFor="su-email">EMAIL ADDRESS</label>
              <input
                id="su-email"
                type="email"
                className={`auth-input${errors.email ? ' auth-input--error' : ''}`}
                placeholder="email@example.com"
                value={form.email}
                onChange={handleChange('email')}
                autoComplete="email"
              />
              {errors.email && <span className="auth-error">{errors.email}</span>}
            </div>

            {/* Password */}
            <div className="auth-field">
              <label className="auth-label" htmlFor="su-password">PASSWORD</label>
              <div className="auth-input-wrap">
                <input
                  id="su-password"
                  type={showPass ? 'text' : 'password'}
                  className={`auth-input${errors.password ? ' auth-input--error' : ''}`}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange('password')}
                  autoComplete="new-password"
                />
                <button type="button" className="auth-eye"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide' : 'Show'}>
                  {showPass ? <EyeClosed /> : <EyeOpen />}
                </button>
              </div>
              {errors.password && <span className="auth-error">{errors.password}</span>}

              {/* Strength bar */}
              {form.password.length > 0 && (
                <div className="pw-strength">
                  <div className="pw-strength-bars">
                    {[1,2,3,4,5].map((i) => (
                      <span key={i} className="pw-bar"
                        style={{ background: i <= strength ? strengthColor[strength] : 'rgba(255,255,255,0.1)' }}
                      />
                    ))}
                  </div>
                  <span className="pw-strength-label" style={{ color: strengthColor[strength] }}>
                    {strengthLabel[strength]}
                  </span>
                </div>
              )}
            </div>

            {/* Confirm */}
            <div className="auth-field">
              <label className="auth-label" htmlFor="su-confirm">CONFIRM PASSWORD</label>
              <div className="auth-input-wrap">
                <input
                  id="su-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  className={`auth-input${errors.confirm ? ' auth-input--error' : ''}`}
                  placeholder="••••••••"
                  value={form.confirm}
                  onChange={handleChange('confirm')}
                  autoComplete="new-password"
                />
                <button type="button" className="auth-eye"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label={showConfirm ? 'Hide' : 'Show'}>
                  {showConfirm ? <EyeClosed /> : <EyeOpen />}
                </button>
              </div>
              {errors.confirm && <span className="auth-error">{errors.confirm}</span>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="signup-submit"
              className="auth-btn-primary"
              disabled={loading}
            >
              {loading ? <span className="auth-spinner" /> : 'Create Account'}
            </button>

            <p className="auth-terms">
              By creating an account, you agree to our{' '}
              <a href="#" className="auth-terms-link">Terms of Service</a> and{' '}
              <a href="#" className="auth-terms-link">Privacy Policy</a>.
            </p>
          </form>

          <p className="auth-switch">
            Already have an account?{' '}
            <Link to="/signin" className="auth-switch-link">Sign in</Link>
          </p>
        </motion.div>
      </main>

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

export default SignUpPage;
