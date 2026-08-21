import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { get, post } from './api';

interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
  avatar?: string;
}

interface AuthValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthValue | null>(null);

function loadToken(): string | null {
  try { return localStorage.getItem('delish_admin_token'); } catch { return null; }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(loadToken);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) { setLoading(false); return; }
    get<{ user: AuthUser }>('/api/auth/me', token)
      .then(({ user }) => setUser(user))
      .catch(() => { setToken(null); localStorage.removeItem('delish_admin_token'); })
      .finally(() => setLoading(false));
  }, [token]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await post<{ token: string; user: AuthUser }>('/api/auth/login', { email, password });
      localStorage.setItem('delish_admin_token', res.token);
      setToken(res.token);
      setUser(res.user);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: e.message || 'Login failed' };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('delish_admin_token');
    setToken(null);
    setUser(null);
  }, []);

  const value: AuthValue = {
    user, token, loading, login, logout,
    isAdmin: !!user && (user.role === 'admin' || user.role === 'superadmin'),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
