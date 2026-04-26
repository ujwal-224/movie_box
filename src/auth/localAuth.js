/**
 * localAuth.js – lightweight browser-side auth backed by localStorage.
 * Stores hashed (btoa) passwords so they are NOT plaintext in DevTools.
 * Replace each function body with a Firebase/Supabase SDK call later.
 */

const USERS_KEY   = 'cinema_users';
const SESSION_KEY = 'cinema_session';

/* ── helpers ───────────────────────────────────────────────────────────────── */
const loadUsers   = () => JSON.parse(localStorage.getItem(USERS_KEY)  || '[]');
const saveUsers   = (u) => localStorage.setItem(USERS_KEY, JSON.stringify(u));
const hash        = (str) => btoa(encodeURIComponent(str));   // simple obfuscation
const saveSession = (user) => localStorage.setItem(SESSION_KEY, JSON.stringify(user));
const clearSession = ()   => localStorage.removeItem(SESSION_KEY);

/** Return the currently logged-in user object, or null */
export const getSession = () => {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
  catch { return null; }
};

/**
 * Sign Up – creates a new user.
 * Throws a string error message on failure.
 */
export const signUp = ({ name, email, password }) => {
  const users = loadUsers();
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('An account with this email already exists.');
  }
  const user = {
    uid:       crypto.randomUUID(),
    name:      name.trim(),
    email:     email.toLowerCase().trim(),
    password:  hash(password),
    createdAt: Date.now(),
  };
  saveUsers([...users, user]);
  // Auto sign in after registration
  const sessionUser = { uid: user.uid, name: user.name, email: user.email };
  saveSession(sessionUser);
  return sessionUser;
};

/**
 * Sign In – validates credentials.
 * Throws a string error message on failure.
 */
export const signIn = ({ email, password }) => {
  const users = loadUsers();
  const user  = users.find((u) => u.email === email.toLowerCase().trim());
  if (!user || user.password !== hash(password)) {
    throw new Error('Incorrect email or password.');
  }
  const sessionUser = { uid: user.uid, name: user.name, email: user.email };
  saveSession(sessionUser);
  return sessionUser;
};

/** Sign Out – clears the session */
export const signOut = () => clearSession();

/**
 * Forgot Password (mock) – in a real app this sends an email.
 * Returns true if the email is registered, false otherwise.
 */
export const requestPasswordReset = (email) => {
  const users = loadUsers();
  return !!users.find((u) => u.email === email.toLowerCase().trim());
};
