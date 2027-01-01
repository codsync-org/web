import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../MotionPrimitives';
import { webConfig } from '../../config';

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

export default function AdminSidebar({
  section,
  onSelectSection,
  summary,
  isDemo,
  adminEmail,
  theme,
  onToggleTheme,
  onSignOut,
  mobileOpen,
  onCloseMobile,
}) {
  const sidebarBody = (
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
                  onSelectSection(item.id);
                  onCloseMobile();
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
            <span className="text-muted">Session</span>
            <span className={isDemo ? 'text-brand' : 'text-success'}>
              {isDemo ? '● Sample' : '● Live API'}
            </span>
          </div>
          <div className="mt-1 truncate font-mono text-[10px] text-ink" title={adminEmail || webConfig.apiUrl}>
            {isDemo ? 'Preview dataset' : adminEmail || 'Admin'}
          </div>
          {!isDemo && (
            <div className="mt-0.5 truncate font-mono text-[10px] text-muted" title={webConfig.apiUrl}>
              {webConfig.apiUrl}
            </div>
          )}
          {isDemo && (
            <button
              type="button"
              onClick={onSignOut}
              className="mt-2.5 w-full rounded-lg border border-brand-line bg-brand-soft py-1.5 text-[11px] font-bold text-brand-strong transition hover:bg-brand hover:text-[#121214]"
            >
              Sign In Live
            </button>
          )}
        </div>
      </div>

      <div className="space-y-1 border-t border-line-soft pt-3">
        <button
          type="button"
          onClick={onToggleTheme}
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
          onClick={onSignOut}
          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-danger transition hover:bg-danger/10"
        >
          <span>{isDemo ? 'Exit preview' : 'Sign out'}</span>
          <span>⇥</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-line-soft bg-surface lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarBody}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseMobile}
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
              {sidebarBody}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
