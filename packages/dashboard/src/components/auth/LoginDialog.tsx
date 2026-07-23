import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthProvider';

export default function LoginDialog() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Redirect if already logged in
  if (isAuthenticated) {
    navigate('/studio', { replace: true });
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Email dan password harus diisi');
      setLoading(false);
      return;
    }

    const result = await login(email, password);
    if (result.ok) {
      navigate('/studio', { replace: true });
    } else {
      setError(result.error || 'Login gagal');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-accent-deep flex items-center justify-center text-white font-extrabold text-2xl mx-auto mb-4 shadow-glow">
            FC
          </div>
          <h1 className="text-xl font-bold">FeedCraft Studio</h1>
          <p className="text-sm text-text-mut mt-1">AI Design Studio · v1.0</p>
        </div>

        {/* Login Form */}
        <div className="p-6 rounded-2xl bg-bg-panel border border-border">
          <h2 className="font-semibold mb-6 text-center">Login</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-text-dim mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@kamu.com"
                className="w-full px-4 py-2.5 rounded-xl bg-bg-deep border border-border text-text placeholder:text-text-mut focus:outline-none focus:border-accent focus:shadow-[0_0_0_2px_rgba(124,58,237,0.2)] transition-all text-sm"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm text-text-dim mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl bg-bg-deep border border-border text-text placeholder:text-text-mut focus:outline-none focus:border-accent focus:shadow-[0_0_0_2px_rgba(124,58,237,0.2)] transition-all text-sm pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-mut hover:text-text text-sm"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-red-400 text-xs bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                ❌ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/90 transition-all disabled:opacity-50 shadow-glow-sm"
            >
              {loading ? 'Loading...' : 'MASUK'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-border text-center">
            <p className="text-xs text-text-mut mb-2">Belum punya akses?</p>
            <a
              href={import.meta.env.VITE_PAYMENT_URL_BASIC || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent text-sm font-medium hover:underline"
            >
              Beli Akses →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
