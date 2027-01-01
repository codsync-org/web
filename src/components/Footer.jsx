import { Link } from 'react-router-dom';

export default function Footer({ showBrandBadge = false }) {
  return (
    <footer className="border-t border-line-soft py-9">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        {showBrandBadge ? (
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center overflow-hidden rounded-[10px] border border-brand-line bg-surface">
              <img src="/assets/icon.png" alt="CodSync Logo" className="h-full w-full object-cover" />
            </span>
            <div>
              <div className="text-[15px] font-bold">CodSync</div>
              <div className="text-xs text-muted">© 2026 Mohit Kumar · Built for developers</div>
            </div>
          </div>
        ) : (
          <div className="text-xs text-muted">© 2026 Mohit Kumar · CodSync</div>
        )}

        <div className="flex flex-wrap gap-5 text-xs sm:text-[13px]">
          {!showBrandBadge && (
            <Link to="/" className="text-muted transition hover:text-ink">
              Home
            </Link>
          )}
          <Link to="/privacy" className="text-muted transition hover:text-ink">
            Privacy Policy
          </Link>
          <Link to="/terms" className="text-muted transition hover:text-ink">
            Terms of Service
          </Link>
          <Link to="/support" className="text-muted transition hover:text-ink">
            Support
          </Link>
          <span aria-hidden="true" className="text-line">·</span>
          <Link to="/admin" className="text-muted transition hover:text-brand">
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
