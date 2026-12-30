import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { theme, toggleTheme } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionLink = (hash) => {
    setMenuOpen(false);
    if (isHome) {
      const target = document.getElementById(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${hash}`);
    }
  };

  const navItemClass = ({ isActive }) =>
    `rounded-lg px-2.5 py-2 text-sm font-medium transition ${
      isActive ? 'bg-elevated text-ink' : 'text-muted hover:bg-elevated hover:text-ink'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line-soft bg-[var(--header-bg)] backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-ink">
          <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-[10px] border border-brand-line bg-surface">
            <img src="/assets/icon.png" alt="CodSync Logo" className="h-full w-full object-cover" />
          </span>
          <span>CodSync</span>
        </Link>

        {isHome ? (
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            <button
              type="button"
              onClick={() => handleSectionLink('features')}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-elevated hover:text-ink"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('platforms')}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-elevated hover:text-ink"
            >
              Platforms
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('screens')}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-elevated hover:text-ink"
            >
              Screenshots
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('verification')}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:bg-elevated hover:text-ink"
            >
              Verification
            </button>
            <NavLink to="/support" className={navItemClass}>
              Support
            </NavLink>
          </nav>
        ) : (
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            <NavLink to="/" end className={navItemClass}>
              Home
            </NavLink>
            <NavLink to="/privacy" className={navItemClass}>
              Privacy Policy
            </NavLink>
            <NavLink to="/terms" className={navItemClass}>
              Terms
            </NavLink>
            <NavLink to="/support" className={navItemClass}>
              Support
            </NavLink>
          </nav>
        )}

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="grid h-10 w-10 place-items-center rounded-[10px] border border-line bg-surface text-ink transition hover:border-brand"
          >
            {theme === 'light' ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            )}
          </button>

          {isHome && (
            <button
              type="button"
              onClick={() => handleSectionLink('download')}
              className="hidden items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-[#121214] shadow-md transition hover:bg-brand-strong md:inline-flex"
            >
              Get the App
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-[10px] border border-line bg-surface text-ink transition hover:border-brand md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-1 border-t border-line-soft bg-surface px-4 py-3 md:hidden">
          {isHome ? (
            <>
              <button
                type="button"
                onClick={() => handleSectionLink('features')}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-muted hover:bg-elevated hover:text-ink"
              >
                Features
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('platforms')}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-muted hover:bg-elevated hover:text-ink"
              >
                Platforms
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('screens')}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-muted hover:bg-elevated hover:text-ink"
              >
                Screenshots
              </button>
            </>
          ) : (
            <NavLink to="/" end className={navItemClass}>
              Home
            </NavLink>
          )}
          <NavLink to="/support" className={navItemClass}>
            Support
          </NavLink>
          <NavLink to="/privacy" className={navItemClass}>
            Privacy Policy
          </NavLink>
          <NavLink to="/terms" className={navItemClass}>
            Terms of Service
          </NavLink>
        </div>
      )}
    </header>
  );
}
