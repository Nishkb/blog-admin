// Minimal client-side auth using localStorage. No external libs.
const USERS_KEY = 'users';
const AUTH_KEY = 'auth';

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
};

const writeJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {
    // ignore
  }
};

export const getUsers = () => readJSON(USERS_KEY, []);
export const saveUsers = (users) => writeJSON(USERS_KEY, users);

export const signupUser = (email, password) => {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return { ok: false, message: 'Email already registered.' };
  }
  users.push({ email, password });
  saveUsers(users);
  return { ok: true };
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const found = users.find(u => u.email === email && u.password === password);
  if (!found) return { ok: false, message: 'Invalid credentials.' };
  const token = Math.random().toString(36).slice(2);
  writeJSON(AUTH_KEY, { email, token, ts: Date.now() });
  return { ok: true };
};

export const logout = () => {
  try { localStorage.removeItem(AUTH_KEY); } catch (_) {}
};

export const isAuthenticated = () => {
  const auth = readJSON(AUTH_KEY, null);
  return !!(auth && auth.token);
};

export const currentUser = () => {
  const auth = readJSON(AUTH_KEY, null);
  return auth?.email || null;
};