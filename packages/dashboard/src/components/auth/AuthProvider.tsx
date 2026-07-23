import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  tier: 'basic' | 'reseller';
  expiresAt: string | null;
}

interface AuthContextType {
  session: { token: string; user: AuthUser } | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  isAuthenticated: false,
  login: async () => ({ ok: false }),
  logout: () => {},
  loading: true,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<{ token: string; user: AuthUser } | null>(null);
  const [loading, setLoading] = useState(true);

  // Load session from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('fc_session_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.expiresAt && Date.now() < parsed.expiresAt) {
          setSession({ token: parsed.token, user: parsed.user });
        } else {
          localStorage.removeItem('fc_session_v1');
        }
      }
    } catch {}
    setLoading(false);
  }, []);

  // Periodic session check every 30s
  useEffect(() => {
    if (!session) return;
    const interval = setInterval(() => {
      try {
        const raw = localStorage.getItem('fc_session_v1');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.expiresAt && Date.now() >= parsed.expiresAt) {
            logout();
          }
        }
      } catch {}
    }, 30000);
    return () => clearInterval(interval);
  }, [session]);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!json.ok) return { ok: false, error: json.error || 'Login gagal' };

      const expiresAt = Date.now() + 3 * 24 * 60 * 60 * 1000; // 3 days
      const data = { token: json.data.token, user: json.data.user };
      localStorage.setItem('fc_session_v1', JSON.stringify({ ...data, expiresAt }));
      setSession(data);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: 'Network error: ' + e.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('fc_session_v1');
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated: !!session,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
