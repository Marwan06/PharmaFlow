import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, TOKEN_KEY } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const onUnauthorized = () => { localStorage.removeItem(TOKEN_KEY); setUser(null); };
    window.addEventListener('pdms:unauthorized', onUnauthorized);
    if (!localStorage.getItem(TOKEN_KEY)) setLoading(false);
    else api.me().then(setUser).catch(() => localStorage.removeItem(TOKEN_KEY)).finally(() => setLoading(false));
    return () => window.removeEventListener('pdms:unauthorized', onUnauthorized);
  }, []);
  const value = useMemo(() => ({ user, loading, isAuthenticated: Boolean(user), login: async (credentials) => { const result = await api.login(credentials); localStorage.setItem(TOKEN_KEY, result.token); setUser(result.user); return result.user; }, register: async (payload) => { const result = await api.register(payload); localStorage.setItem(TOKEN_KEY, result.token); setUser(result.user); return result.user; }, logout: () => { localStorage.removeItem(TOKEN_KEY); setUser(null); } }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
