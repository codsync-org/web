import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import { DEFAULT_API_BASE, PLATFORM_LABELS, SAMPLE_ADMIN_DATA } from '../data/adminData';

const TOKEN_STORAGE_KEY = 'codsync.admin.token';
const API_STORAGE_KEY = 'codsync.admin.apiUrl';

const NAV_ITEMS = [
  { id: 'users', label: 'Registered Users', icon: 'users' },
  { id: 'colleges', label: 'Colleges', icon: 'building' },
  { id: 'platforms', label: 'Platform Handles', icon: 'layers' },
];

function SidebarIcon({ name }) {
  switch (name) {
    case 'users':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'building':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1M9 13h1M9 17h1M14 9h1M14 13h1M14 17h1" />
        </svg>
      );
    case 'layers':
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </svg>
      );
  }
}

function initials(name) {
  if (!name) return 'CS';
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function toCsv(rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const head = ['ID', 'Display Name', 'Username', 'Email', 'College', 'Auth Providers', 'Onboarding', 'Pulse Score', 'Total Solved', 'Verified Handles', 'Joined At'];
  const lines = [head.map(esc).join(',')];
  for (const u of rows) {
    lines.push(
      [
        u.id,
        u.displayName,
        u.username,
        u.email || '',
        u.college || '',
        (u.authProviders || []).join('+'),
        u.onboardingCompleted ? 'Completed' : 'Pending',
        Math.round(u.score || 0),
        u.totalSolved || 0,
        u.verifiedAccounts || 0,
        u.createdAt || '',
      ]
        .map(esc)
        .join(',')
    );
  }
  return lines.join('\n');
}

export default function AdminPage() {
  const { theme, toggleTheme, showToast } = useApp();

  const [apiBase, setApiBase] = useState(() => {
    try {
      return localStorage.getItem(API_STORAGE_KEY) || DEFAULT_API_BASE;
    } catch {
      return DEFAULT_API_BASE;
    }
  });
  const [token, setToken] = useState(() => {
    try {
      return sessionStorage.getItem(TOKEN_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [tokenInput, setTokenInput] = useState(token);
  const [mode, setMode] = useState(() => (token ? 'live' : 'locked'));

  const [section, setSection] = useState('users');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [search, setSearch] = useState('');
  const [providerFilter, setProviderFilter] = useState('all');
  const [onboardingFilter, setOnboardingFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = useCallback(async (activeToken, activeBase) => {
    const cleanBase = (activeBase || DEFAULT_API_BASE).trim().replace(/\/$/, '');
    const cleanToken = (activeToken || '').trim();
    if (!cleanToken) return;

    setLoading(true);
    setAuthError('');
    try {
      const res = await fetch(`${cleanBase}/api/admin/users`, {
        headers: {
          Accept: 'application/json',
          'X-Admin-Token': cleanToken,
        },
      });
      const text = await res.text();
      let json = {};
      try {
        json = text ? JSON.parse(text) : {};
      } catch {
        json = {};
      }
      if (!res.ok) {
        const msg = json?.message || `Authentication failed (${res.status})`;
        if (res.status === 401) {
          setMode('locked');
          try {
            sessionStorage.removeItem(TOKEN_STORAGE_KEY);
          } catch {
            // ignore
          }
        }
        setAuthError(msg);
        return;
      }
      try {
        sessionStorage.setItem(TOKEN_STORAGE_KEY, cleanToken);
        localStorage.setItem(API_STORAGE_KEY, cleanBase);
      } catch {
        // ignore
      }
      setToken(cleanToken);
      setApiBase(cleanBase);
      setData(json);
      setMode('live');
    } catch {
      setAuthError(`Could not reach ${cleanBase}. Check the backend status or API URL.`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (mode === 'live' && token && !data) {
      fetchUsers(token, apiBase);
    }
  }, [mode, token, apiBase, data, fetchUsers]);

  const handleUnlock = (e) => {
    e.preventDefault();
    fetchUsers(tokenInput, apiBase);
  };

  const enterDemoMode = () => {
    setAuthError('');
    setData(SAMPLE_ADMIN_DATA);
    setMode('demo');
  };

  const lockPortal = () => {
    try {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // ignore
    }
    setToken('');
    setTokenInput('');
    setData(null);
    setSelectedUser(null);
    setMode('locked');
  };

  const allUsers = useMemo(() => data?.users ?? [], [data]);
  const summary = useMemo(
    () =>
      data?.summary ?? {
        totalUsers: 0,
        newLast7Days: 0,
        onboardedUsers: 0,
        googleUsers: 0,
        appleUsers: 0,
        collegesCount: 0,
        totalLinkedAccounts: 0,
        totalVerifiedAccounts: 0,
      },
    [data]
  );

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allUsers.filter((u) => {
      const providers = u.authProviders || [];
      if (providerFilter === 'google' && !providers.includes('GOOGLE')) return false;
      if (providerFilter === 'apple' && !providers.includes('APPLE')) return false;
      if (onboardingFilter === 'completed' && !u.onboardingCompleted) return false;
      if (onboardingFilter === 'pending' && u.onboardingCompleted) return false;
      if (!q) return true;

      if (
        (u.displayName || '').toLowerCase().includes(q) ||
        (u.username || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.college || '').toLowerCase().includes(q)
      ) {
        return true;
      }
      return (u.platforms || []).some(
        (p) => (p.handle || '').toLowerCase().includes(q) || (p.platform || '').toLowerCase().includes(q)
      );
    });
  }, [allUsers, search, providerFilter, onboardingFilter]);

  const collegeStats = useMemo(() => {
    const map = new Map();
    for (const u of allUsers) {
      const key = (u.college || '').trim() || 'Unassigned / Onboarding Pending';
      const cur = map.get(key) || { name: key, users: 0, verifiedHandles: 0, scoreSum: 0, totalSolved: 0 };
      cur.users += 1;
      cur.verifiedHandles += u.verifiedAccounts || 0;
      cur.scoreSum += u.score || 0;
      cur.totalSolved += u.totalSolved || 0;
      map.set(key, cur);
    }
    const q = search.trim().toLowerCase();
    return Array.from(map.values())
      .filter((c) => !q || c.name.toLowerCase().includes(q))
      .sort((a, b) => b.users - a.users || b.scoreSum - a.scoreSum);
  }, [allUsers, search]);

  const platformSummary = useMemo(() => {
    const map = new Map();
    for (const key of Object.keys(PLATFORM_LABELS)) {
      map.set(key, { key, ...PLATFORM_LABELS[key], linked: 0, verified: 0, errors: 0 });
    }
    for (const u of allUsers) {
      for (const p of u.platforms || []) {
        const entry = map.get(p.platform);
        if (!entry) continue;
        entry.linked += 1;
        if (p.verified) entry.verified += 1;
        if (p.status === 'ERROR') entry.errors += 1;
      }
    }
    return Array.from(map.values());
  }, [allUsers]);

  const platformHandles = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = [];
    for (const u of allUsers) {
      for (const p of u.platforms || []) {
        if (
          q &&
          !(p.handle || '').toLowerCase().includes(q) &&
          !(p.platform || '').toLowerCase().includes(q) &&
          !(u.displayName || '').toLowerCase().includes(q) &&
          !(u.username || '').toLowerCase().includes(q)
        ) {
          continue;
        }
        list.push({ user: u, account: p });
      }
    }
    return list;
  }, [allUsers, search]);

  const handleExportCsv = () => {
    const csv = toCsv(filteredUsers);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `codsync-users-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredUsers.length} user records to CSV.`);
  };

  if (mode === 'locked') {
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
              Restricted Access
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight">CodSync Admin Portal</h1>
            <p className="mt-1.5 text-sm text-muted">
              Connect with your server <code className="font-mono text-xs text-ink">ADMIN_TOKEN</code> (or{' '}
              <code className="font-mono text-xs text-ink">CRON_TOKEN</code>) to inspect registered users, colleges, and verified handles.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label htmlFor="admin-api" className="mb-1.5 block text-xs font-semibold tracking-wide text-muted uppercase">
                Backend API URL
              </label>
              <input
                id="admin-api"
                type="url"
                required
                value={apiBase}
                onChange={(e) => setApiBase(e.target.value)}
                placeholder="https://server-gnc4.onrender.com"
                className="w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 font-mono text-xs text-ink placeholder:text-muted focus:border-brand focus:outline-none"
              />
              <div className="mt-1.5 flex gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={() => setApiBase(DEFAULT_API_BASE)}
                  className="text-muted transition hover:text-brand"
                >
                  Use Production
                </button>
                <span className="text-line">·</span>
                <button
                  type="button"
                  onClick={() => setApiBase('http://localhost:8080')}
                  className="text-muted transition hover:text-brand"
                >
                  Use Localhost (:8080)
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="admin-token" className="mb-1.5 block text-xs font-semibold tracking-wide text-muted uppercase">
                Admin Access Token
              </label>
              <input
                id="admin-token"
                type="password"
                required
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="Enter ADMIN_TOKEN or CRON_TOKEN"
                className="w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 font-mono text-xs text-ink placeholder:text-muted focus:border-brand focus:outline-none"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-xs font-medium text-danger">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-[#121214] transition hover:bg-brand-strong disabled:opacity-60"
            >
              {loading ? 'Verifying...' : 'Open Live Admin Dashboard'}
            </button>
          </form>

          <div className="mt-5 border-t border-line-soft pt-4">
            <button
              type="button"
              onClick={enterDemoMode}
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

  const onboardPct = summary.totalUsers > 0 ? Math.round((summary.onboardedUsers / summary.totalUsers) * 100) : 0;

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="mb-6 flex items-center justify-between px-2">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center overflow-hidden rounded-[9px] border border-brand-line bg-elevated">
              <img src="/assets/icon.png" alt="CodSync Logo" className="h-full w-full object-cover" />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-tight text-ink">CodSync</div>
              <div className="text-[11px] font-semibold text-muted">Admin Console</div>
            </div>
          </Link>
        </div>

        <div className="mb-2 px-2 text-[10px] font-bold tracking-[0.12em] text-muted uppercase">Directory</div>
        <nav className="space-y-1" aria-label="Admin sections">
          {NAV_ITEMS.map((item) => {
            const active = section === item.id;
            const count =
              item.id === 'users'
                ? summary.totalUsers
                : item.id === 'colleges'
                  ? summary.collegesCount
                  : summary.totalLinkedAccounts;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id);
                  setMobileNavOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition ${
                  active
                    ? 'border border-brand-line bg-brand-soft text-brand-strong'
                    : 'border border-transparent text-muted hover:bg-elevated hover:text-ink'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <SidebarIcon name={item.icon} />
                  <span>{item.label}</span>
                </span>
                <span
                  className={`tnum rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                    active ? 'bg-brand/20 text-brand-strong' : 'bg-elevated text-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="mt-6 rounded-xl border border-line-soft bg-bg/70 p-3">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="text-muted">Data Source</span>
            <span className={mode === 'live' ? 'text-success' : 'text-brand'}>
              {mode === 'live' ? '● Live API' : '● Sample'}
            </span>
          </div>
          <div className="mt-1 truncate font-mono text-[10px] text-muted" title={apiBase}>
            {mode === 'live' ? apiBase : 'Preview dataset'}
          </div>
          {mode === 'demo' && (
            <button
              type="button"
              onClick={lockPortal}
              className="mt-2.5 w-full rounded-lg border border-brand-line bg-brand-soft py-1.5 text-[11px] font-bold text-brand-strong transition hover:bg-brand hover:text-[#121214]"
            >
              Connect Live Backend
            </button>
          )}
        </div>
      </div>

      <div className="space-y-1 border-t border-line-soft pt-3">
        <button
          type="button"
          onClick={toggleTheme}
          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-muted transition hover:bg-elevated hover:text-ink"
        >
          <span>Theme</span>
          <span className="rounded-md border border-line bg-bg px-2 py-0.5 text-[11px] text-ink capitalize">
            {theme}
          </span>
        </button>

        <Link
          to="/"
          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-muted transition hover:bg-elevated hover:text-ink"
        >
          <span>Public Website</span>
          <span>↗</span>
        </Link>

        <button
          type="button"
          onClick={lockPortal}
          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-danger transition hover:bg-danger/10"
        >
          <span>{mode === 'live' ? 'Sign out' : 'Exit preview'}</span>
          <span>⇥</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-bg text-ink">
      <aside className="hidden w-64 shrink-0 border-r border-line-soft bg-surface lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 z-50 flex bg-black/70 backdrop-blur-sm lg:hidden"
          >
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-64 border-r border-line bg-surface"
            >
              {sidebarContent}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line-soft bg-[var(--header-bg)] px-4 py-3.5 backdrop-blur-lg sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-surface text-ink lg:hidden"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-extrabold tracking-tight sm:text-xl">
                {section === 'users'
                  ? 'Registered Users'
                  : section === 'colleges'
                    ? 'Colleges Directory'
                    : 'Platform Handles'}
              </h1>
              <p className="truncate text-xs text-muted">
                {data?.generatedAt ? `Synced ${formatDateTime(data.generatedAt)}` : 'Real-time user directory'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {mode === 'live' && (
              <button
                type="button"
                onClick={() => fetchUsers(token, apiBase)}
                disabled={loading}
                className="rounded-lg border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink transition hover:border-brand disabled:opacity-60"
              >
                {loading ? 'Refreshing...' : '↻ Refresh'}
              </button>
            )}
            <button
              type="button"
              onClick={handleExportCsv}
              className="rounded-lg bg-brand px-3.5 py-2 text-xs font-bold text-[#121214] transition hover:bg-brand-strong"
            >
              Export CSV
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-7">
          {authError && (
            <div className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-xs font-medium text-danger">
              {authError}
            </div>
          )}

          <section className="grid grid-cols-2 gap-3.5 lg:grid-cols-4" aria-label="Overview metrics">
            <div className="rounded-2xl border border-line bg-surface p-4">
              <div className="text-[11px] font-bold tracking-wider text-muted uppercase">Total Users</div>
              <div className="mt-2 flex items-baseline justify-between gap-2">
                <span className="tnum text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {summary.totalUsers}
                </span>
                <span className="tnum text-xs font-semibold text-success">+{summary.newLast7Days} (7d)</span>
              </div>
              <div className="mt-1 text-[11px] text-muted">
                {summary.googleUsers} Google · {summary.appleUsers} Apple
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-4">
              <div className="text-[11px] font-bold tracking-wider text-muted uppercase">Onboarded</div>
              <div className="mt-2 flex items-baseline justify-between gap-2">
                <span className="tnum text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {summary.onboardedUsers}
                </span>
                <span className="tnum text-xs font-semibold text-brand">{onboardPct}%</span>
              </div>
              <div className="mt-1 text-[11px] text-muted">Completed name &amp; college</div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-4">
              <div className="text-[11px] font-bold tracking-wider text-muted uppercase">Verified Handles</div>
              <div className="mt-2 flex items-baseline justify-between gap-2">
                <span className="tnum text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {summary.totalVerifiedAccounts}
                </span>
                <span className="tnum text-xs font-semibold text-muted">/ {summary.totalLinkedAccounts} linked</span>
              </div>
              <div className="mt-1 text-[11px] text-muted">Across 6 coding platforms</div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-4">
              <div className="text-[11px] font-bold tracking-wider text-muted uppercase">Colleges</div>
              <div className="mt-2 flex items-baseline justify-between gap-2">
                <span className="tnum text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {summary.collegesCount}
                </span>
                <span className="text-xs font-semibold text-cyan">Active</span>
              </div>
              <div className="mt-1 text-[11px] text-muted">Unique campuses represented</div>
            </div>
          </section>

          <section className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative min-w-0 flex-1">
              <svg
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  section === 'colleges'
                    ? 'Filter colleges by name...'
                    : 'Search by name, @username, email, college, or coding handle...'
                }
                className="w-full rounded-xl border border-line bg-bg py-2 pr-3 pl-9 text-xs text-ink placeholder:text-muted focus:border-brand focus:outline-none sm:text-[13px]"
              />
            </div>

            {section === 'users' && (
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by sign-in provider"
                  value={providerFilter}
                  onChange={(e) => setProviderFilter(e.target.value)}
                  className="rounded-xl border border-line bg-bg px-3 py-2 text-xs font-semibold text-ink focus:border-brand focus:outline-none"
                >
                  <option value="all">All Providers</option>
                  <option value="google">Google Sign-In</option>
                  <option value="apple">Sign in with Apple</option>
                </select>

                <select
                  aria-label="Filter by onboarding state"
                  value={onboardingFilter}
                  onChange={(e) => setOnboardingFilter(e.target.value)}
                  className="rounded-xl border border-line bg-bg px-3 py-2 text-xs font-semibold text-ink focus:border-brand focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="completed">Onboarded</option>
                  <option value="pending">Pending Onboarding</option>
                </select>
              </div>
            )}
          </section>

          {section === 'users' && (
            <section className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line-soft px-5 py-3.5">
                <div className="text-xs font-semibold text-muted">
                  Showing <strong className="tnum text-ink">{filteredUsers.length}</strong> of{' '}
                  <strong className="tnum text-ink">{allUsers.length}</strong> registered users
                </div>
                <div className="hidden text-[11px] text-muted sm:block">Click any row for full account details</div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-line-soft bg-elevated/45 text-[11px] font-bold tracking-wider text-muted uppercase">
                      <th className="py-3 pr-4 pl-5">User</th>
                      <th className="px-4 py-3">Email &amp; Auth</th>
                      <th className="px-4 py-3">College</th>
                      <th className="px-4 py-3">Linked Platforms</th>
                      <th className="px-4 py-3 text-right">Pulse</th>
                      <th className="px-4 py-3 text-right">Solved</th>
                      <th className="py-3 pr-5 pl-4 text-right">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line-soft text-[13px]">
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center text-sm text-muted">
                          No registered users match your current search or filters.
                        </td>
                      </tr>
                    ) : (
                      filteredUsers.map((u) => (
                        <tr
                          key={u.id}
                          onClick={() => setSelectedUser(u)}
                          className="cursor-pointer transition-colors hover:bg-elevated/45"
                        >
                          <td className="py-3.5 pr-4 pl-5 align-middle">
                            <div className="flex items-center gap-3">
                              {u.avatarUrl ? (
                                <img
                                  src={u.avatarUrl}
                                  alt={u.displayName}
                                  className="h-9 w-9 shrink-0 rounded-full border border-line object-cover"
                                />
                              ) : (
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-line bg-brand-soft text-xs font-extrabold text-brand">
                                  {initials(u.displayName)}
                                </div>
                              )}
                              <div className="min-w-0">
                                <div className="truncate font-bold text-ink">{u.displayName}</div>
                                <div className="truncate font-mono text-[11px] text-muted">@{u.username}</div>
                              </div>
                            </div>
                          </td>

                          <td className="px-4 py-3.5 align-middle">
                            <div className="max-w-[210px] truncate text-xs font-medium text-ink" title={u.email || ''}>
                              {u.email || <span className="text-muted">Private / None</span>}
                            </div>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {(u.authProviders || []).map((prov) => (
                                <span
                                  key={prov}
                                  className="rounded border border-line bg-elevated px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-muted uppercase"
                                >
                                  {prov}
                                </span>
                              ))}
                            </div>
                          </td>

                          <td className="px-4 py-3.5 align-middle">
                            {u.college ? (
                              <div className="max-w-[180px] truncate text-xs font-medium text-ink" title={u.college}>
                                {u.college}
                              </div>
                            ) : (
                              <span className="inline-flex rounded-full border border-brand-line bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand-strong">
                                Onboarding pending
                              </span>
                            )}
                          </td>

                          <td className="px-4 py-3.5 align-middle">
                            {!u.platforms || u.platforms.length === 0 ? (
                              <span className="text-xs text-muted">None linked</span>
                            ) : (
                              <div className="flex flex-wrap gap-1.5">
                                {u.platforms.map((p) => {
                                  const meta = PLATFORM_LABELS[p.platform] || { short: p.platform };
                                  return (
                                    <span
                                      key={p.platform}
                                      title={`${p.platform}: @${p.handle} (${p.verified ? 'Verified' : p.status})`}
                                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                                        p.verified
                                          ? 'border-success/35 bg-success-soft text-success'
                                          : 'border-line bg-elevated text-muted'
                                      }`}
                                    >
                                      <span>{meta.short}</span>
                                      {p.verified && <span>✓</span>}
                                    </span>
                                  );
                                })}
                              </div>
                            )}
                          </td>

                          <td className="tnum px-4 py-3.5 text-right align-middle font-extrabold text-brand">
                            {Math.round(u.score || 0).toLocaleString()}
                          </td>

                          <td className="tnum px-4 py-3.5 text-right align-middle font-semibold text-ink">
                            {(u.totalSolved || 0).toLocaleString()}
                          </td>

                          <td className="tnum py-3.5 pr-5 pl-4 text-right align-middle text-xs whitespace-nowrap text-muted">
                            {formatDate(u.createdAt)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {section === 'colleges' && (
            <section className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="border-b border-line-soft px-5 py-3.5 text-xs font-semibold text-muted">
                <strong className="tnum text-ink">{collegeStats.length}</strong> college groups across registered users
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-line-soft bg-elevated/45 text-[11px] font-bold tracking-wider text-muted uppercase">
                      <th className="py-3 pr-4 pl-5">College Name</th>
                      <th className="px-4 py-3 text-right">Users</th>
                      <th className="px-4 py-3 text-right">Verified Handles</th>
                      <th className="px-4 py-3 text-right">Total Solved</th>
                      <th className="py-3 pr-5 pl-4 text-right">Avg Pulse Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line-soft text-[13px]">
                    {collegeStats.map((c) => (
                      <tr key={c.name} className="transition-colors hover:bg-elevated/40">
                        <td className="py-3.5 pr-4 pl-5 font-semibold text-ink">{c.name}</td>
                        <td className="tnum px-4 py-3.5 text-right font-bold text-ink">{c.users}</td>
                        <td className="tnum px-4 py-3.5 text-right font-semibold text-success">{c.verifiedHandles}</td>
                        <td className="tnum px-4 py-3.5 text-right font-semibold text-ink">
                          {c.totalSolved.toLocaleString()}
                        </td>
                        <td className="tnum py-3.5 pr-5 pl-4 text-right font-extrabold text-brand">
                          {Math.round(c.scoreSum / c.users).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {section === 'platforms' && (
            <div className="space-y-5">
              <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
                {platformSummary.map((p) => (
                  <div key={p.key} className="rounded-2xl border border-line bg-surface p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-ink">{p.name}</span>
                      <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                    </div>
                    <div className="tnum mt-2 text-2xl font-extrabold">{p.linked}</div>
                    <div className="mt-1 text-[11px] text-muted">
                      <span className="font-semibold text-success">{p.verified} verified</span>
                      {p.errors > 0 ? <span className="text-danger"> · {p.errors} err</span> : null}
                    </div>
                  </div>
                ))}
              </section>

              <section className="overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="border-b border-line-soft px-5 py-3.5 text-xs font-semibold text-muted">
                  <strong className="tnum text-ink">{platformHandles.length}</strong> linked platform accounts
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-line-soft bg-elevated/45 text-[11px] font-bold tracking-wider text-muted uppercase">
                        <th className="py-3 pr-4 pl-5">Platform</th>
                        <th className="px-4 py-3">Handle</th>
                        <th className="px-4 py-3">Owner</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Rating</th>
                        <th className="py-3 pr-5 pl-4 text-right">Solved</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line-soft text-[13px]">
                      {platformHandles.map(({ user: u, account: p }, idx) => (
                        <tr
                          key={`${u.id}-${p.platform}-${idx}`}
                          onClick={() => setSelectedUser(u)}
                          className="cursor-pointer transition-colors hover:bg-elevated/40"
                        >
                          <td className="py-3 pr-4 pl-5 font-semibold text-ink">
                            {PLATFORM_LABELS[p.platform]?.name || p.platform}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-brand-strong">@{p.handle}</td>
                          <td className="px-4 py-3 text-xs">
                            <span className="font-semibold text-ink">{u.displayName}</span>{' '}
                            <span className="text-muted">(@{u.username})</span>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                                p.verified
                                  ? 'border-success/35 bg-success-soft text-success'
                                  : p.status === 'ERROR'
                                    ? 'border-danger/35 bg-danger/10 text-danger'
                                    : 'border-line bg-elevated text-muted'
                              }`}
                            >
                              {p.verified ? '✓ Verified' : p.status}
                            </span>
                          </td>
                          <td className="tnum px-4 py-3 text-right font-semibold text-ink">
                            {p.rating ? p.rating.toLocaleString() : '—'}
                          </td>
                          <td className="tnum py-3 pr-5 pl-4 text-right font-semibold text-ink">
                            {(p.totalSolved || 0).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}
        </main>
      </div>

      <AnimatePresence>
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedUser(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col border-l border-line bg-surface shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-line-soft p-5 sm:p-6">
                <div className="flex min-w-0 items-center gap-3.5">
                  {selectedUser.avatarUrl ? (
                    <img
                      src={selectedUser.avatarUrl}
                      alt={selectedUser.displayName}
                      className="h-12 w-12 shrink-0 rounded-full border border-brand-line object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-line bg-brand-soft text-sm font-extrabold text-brand">
                      {initials(selectedUser.displayName)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-extrabold tracking-tight">{selectedUser.displayName}</h2>
                    <div className="truncate font-mono text-xs text-muted">
                      @{selectedUser.username} · ID #{selectedUser.id}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  aria-label="Close user details"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-xs font-bold text-ink transition hover:border-brand"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="col-span-2 rounded-xl border border-line-soft bg-bg p-3.5">
                    <div className="text-[10px] font-bold tracking-wider text-muted uppercase">Email Address</div>
                    <div className="mt-1 font-mono text-xs font-medium break-all text-ink">
                      {selectedUser.email || 'Not provided (Apple private / omitted)'}
                    </div>
                  </div>

                  <div className="rounded-xl border border-line-soft bg-bg p-3.5">
                    <div className="text-[10px] font-bold tracking-wider text-muted uppercase">College</div>
                    <div className="mt-1 font-semibold text-ink">{selectedUser.college || 'Pending'}</div>
                  </div>

                  <div className="rounded-xl border border-line-soft bg-bg p-3.5">
                    <div className="text-[10px] font-bold tracking-wider text-muted uppercase">Auth Providers</div>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {(selectedUser.authProviders || []).map((p) => (
                        <span
                          key={p}
                          className="rounded border border-brand-line bg-brand-soft px-1.5 py-0.5 text-[10px] font-bold text-brand-strong"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-line-soft bg-bg p-3.5">
                    <div className="text-[10px] font-bold tracking-wider text-muted uppercase">Joined</div>
                    <div className="tnum mt-1 font-semibold text-ink">{formatDateTime(selectedUser.createdAt)}</div>
                  </div>

                  <div className="rounded-xl border border-line-soft bg-bg p-3.5">
                    <div className="text-[10px] font-bold tracking-wider text-muted uppercase">Timezone &amp; Devices</div>
                    <div className="mt-1 font-semibold text-ink">
                      {selectedUser.timezone || 'UTC'} · <span className="tnum">{selectedUser.deviceCount || 0}</span>{' '}
                      push
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-brand-line/60 bg-bg p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-muted uppercase">Pulse Analytics</span>
                    <span className="text-[11px] font-semibold text-muted">
                      Last Sync: {formatDateTime(selectedUser.lastManualSync)}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="rounded-xl bg-surface p-2.5">
                      <div className="tnum text-base font-extrabold text-brand">
                        {Math.round(selectedUser.score || 0).toLocaleString()}
                      </div>
                      <div className="text-[10px] font-semibold text-muted">Pulse</div>
                    </div>
                    <div className="rounded-xl bg-surface p-2.5">
                      <div className="tnum text-base font-extrabold text-ink">
                        {(selectedUser.totalSolved || 0).toLocaleString()}
                      </div>
                      <div className="text-[10px] font-semibold text-muted">Solved</div>
                    </div>
                    <div className="rounded-xl bg-surface p-2.5">
                      <div className="tnum text-base font-extrabold text-success">{selectedUser.currentStreak || 0}d</div>
                      <div className="text-[10px] font-semibold text-muted">Streak</div>
                    </div>
                    <div className="rounded-xl bg-surface p-2.5">
                      <div className="tnum text-base font-extrabold text-ink">{selectedUser.totalContests || 0}</div>
                      <div className="text-[10px] font-semibold text-muted">Contests</div>
                    </div>
                  </div>
                  <div className="tnum mt-3 flex justify-between px-1 text-[11px] font-semibold">
                    <span className="text-success">Easy: {selectedUser.easySolved || 0}</span>
                    <span className="text-warning">Medium: {selectedUser.mediumSolved || 0}</span>
                    <span className="text-danger">Hard: {selectedUser.hardSolved || 0}</span>
                  </div>
                </div>

                <div>
                  <div className="mb-2.5 text-[11px] font-bold tracking-wider text-muted uppercase">
                    Linked Coding Platforms ({selectedUser.platforms?.length || 0})
                  </div>
                  {!selectedUser.platforms || selectedUser.platforms.length === 0 ? (
                    <div className="rounded-xl border border-line-soft bg-bg p-4 text-center text-xs text-muted">
                      No coding platforms linked yet.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {selectedUser.platforms.map((p) => (
                        <div key={p.platform} className="rounded-xl border border-line-soft bg-bg p-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <div className="text-xs font-bold text-ink">
                                {PLATFORM_LABELS[p.platform]?.name || p.platform}
                              </div>
                              <div className="font-mono text-xs text-brand-strong">@{p.handle}</div>
                            </div>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                                p.verified
                                  ? 'border-success/35 bg-success-soft text-success'
                                  : p.status === 'ERROR'
                                    ? 'border-danger/35 bg-danger/10 text-danger'
                                    : 'border-line bg-elevated text-muted'
                              }`}
                            >
                              {p.verified ? '✓ Verified' : p.status}
                            </span>
                          </div>

                          <div className="tnum mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
                            <span>Solved: <strong className="text-ink">{p.totalSolved ?? 0}</strong></span>
                            {p.rating != null && (
                              <span>Rating: <strong className="text-ink">{p.rating}</strong></span>
                            )}
                            {p.maxRating != null && (
                              <span>Max: <strong className="text-ink">{p.maxRating}</strong></span>
                            )}
                            <span>Contests: <strong className="text-ink">{p.contestsAttended ?? 0}</strong></span>
                          </div>

                          {p.lastError && (
                            <div className="mt-2 rounded-lg bg-danger/10 px-2.5 py-1.5 text-[11px] text-danger">
                              {p.lastError}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
