import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import { loadAdminSession, loginAdmin } from '../api/adminClient';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useApp();

  const [email, setEmail] = useState(() => loadAdminSession().email || 'mohitxdev@gmail.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (loadAdminSession().token) {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) return;

    setLoading(true);
    setError('');
    try {
      await loginAdmin(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-bg px-4 py-8 text-ink">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-base font-extrabold tracking-tight">
          <span className="grid h-8 w-8 place-items-center overflow-hidden rounded-[9px] border border-brand-line bg-surface">
            <img src="/assets/icon.png" alt="CodSync Logo" className="h-full w-full object-cover" />
          </span>
          <span>CodSync</span>
          <span className="rounded-md border border-line bg-surface px-2 py-0.5 text-[11px] font-semibold text-muted">
            Admin
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-ink transition hover:border-brand"
          >
            {theme === 'light' ? '☾' : '☀'}
          </button>
          <Link
            to="/"
            className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-brand hover:text-ink"
          >
            ← Back to Site
          </Link>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
        className="mx-auto my-auto w-full max-w-md rounded-2xl border border-line bg-surface p-7 shadow-[var(--card-shadow)]"
      >
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-brand-soft px-2.5 py-1 text-[11px] font-bold tracking-wide text-brand-strong uppercase">
            Admin Sign In
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight">CodSync Admin Portal</h1>
          <p className="mt-1.5 text-sm text-muted">
            Sign in with your administrator email and password to view registered users, college metrics, and verified
            handles.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-xs font-semibold tracking-wide text-muted uppercase">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="mohitxdev@gmail.com"
              className="w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-xs font-semibold tracking-wide text-muted uppercase">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-xs font-medium text-danger">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-[#121214] transition hover:bg-brand-strong disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="mt-5 border-t border-line-soft pt-4">
          <button
            type="button"
            onClick={() => navigate('/admin', { state: { demo: true } })}
            className="w-full rounded-xl border border-line bg-elevated/60 px-4 py-2.5 text-xs font-semibold text-muted transition hover:border-brand-line hover:text-ink"
          >
            Preview Dashboard Layout (Sample Data)
          </button>
        </div>
      </motion.div>

      <div className="text-center text-xs text-muted">© 2026 CodSync · Admin Portal</div>
    </div>
  );
}
