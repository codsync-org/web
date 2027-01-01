import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { clearAdminSession, fetchAdminUsers, loadAdminSession } from '../api/adminClient';
import { PLATFORM_LABELS, SAMPLE_ADMIN_DATA } from '../data/adminData';
import { exportUsersToCsv, formatDateTime } from '../utils/adminFormat';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminKpiGrid from '../components/admin/AdminKpiGrid';
import AdminUsersTable from '../components/admin/AdminUsersTable';
import AdminCollegesTable from '../components/admin/AdminCollegesTable';
import AdminPlatformsView from '../components/admin/AdminPlatformsView';
import AdminUserDrawer from '../components/admin/AdminUserDrawer';

export default function AdminPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme, showToast } = useApp();

  const initialSession = loadAdminSession();
  const isDemo = !initialSession.token && Boolean(location.state?.demo);

  const [session, setSession] = useState(initialSession);
  const [section, setSection] = useState('users');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [data, setData] = useState(() => (isDemo ? SAMPLE_ADMIN_DATA : null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [providerFilter, setProviderFilter] = useState('all');
  const [onboardingFilter, setOnboardingFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);

  const handleSignOut = useCallback(() => {
    clearAdminSession();
    setSession({ token: '', email: '' });
    setSelectedUser(null);
    navigate('/admin/login', { replace: true });
  }, [navigate]);

  const loadLiveUsers = useCallback(
    async (activeToken) => {
      if (!activeToken) return;
      setLoading(true);
      setError('');
      try {
        const json = await fetchAdminUsers(activeToken);
        setData(json);
      } catch (err) {
        if (err && err.status === 401) {
          handleSignOut();
          return;
        }
        setError(err instanceof Error ? err.message : 'Failed to load registered users');
      } finally {
        setLoading(false);
      }
    },
    [handleSignOut]
  );

  useEffect(() => {
    if (!session.token && !isDemo) {
      navigate('/admin/login', { replace: true });
      return;
    }
    if (session.token && !data) {
      loadLiveUsers(session.token);
    }
  }, [session.token, isDemo, data, loadLiveUsers, navigate]);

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
    exportUsersToCsv(filteredUsers);
    showToast(`Exported ${filteredUsers.length} user records to CSV.`);
  };

  if (!session.token && !isDemo) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-bg text-ink">
      <AdminSidebar
        section={section}
        onSelectSection={setSection}
        summary={summary}
        isDemo={isDemo}
        adminEmail={session.email}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSignOut={handleSignOut}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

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
            {!isDemo && (
              <button
                type="button"
                onClick={() => loadLiveUsers(session.token)}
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
          {error && (
            <div className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-xs font-medium text-danger">
              {error}
            </div>
          )}

          <AdminKpiGrid summary={summary} />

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
            <AdminUsersTable
              users={filteredUsers}
              totalUsers={allUsers.length}
              onSelectUser={setSelectedUser}
            />
          )}

          {section === 'colleges' && <AdminCollegesTable colleges={collegeStats} />}

          {section === 'platforms' && (
            <AdminPlatformsView
              platformSummary={platformSummary}
              platformHandles={platformHandles}
              onSelectUser={setSelectedUser}
            />
          )}
        </main>
      </div>

      <AdminUserDrawer user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
}
