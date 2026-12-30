import { CODSYNC_LINKS } from '../data/siteData';
import { useApp } from '../context/AppContext';

export default function StoreBadges({ className = '', variant = 'card', centered = false }) {
  const { showToast } = useApp();

  const handleStoreClick = (event, store) => {
    const url = store === 'ios' ? CODSYNC_LINKS.appStoreUrl : CODSYNC_LINKS.playStoreUrl;
    if (!url || url === '#') {
      event.preventDefault();
      showToast(
        store === 'ios'
          ? 'CodSync for iOS is currently in App Store review — public link coming shortly.'
          : 'CodSync for Android is launching soon on Google Play.'
      );
    }
  };

  const iosLive = CODSYNC_LINKS.appStoreUrl && CODSYNC_LINKS.appStoreUrl !== '#';
  const androidLive = CODSYNC_LINKS.playStoreUrl && CODSYNC_LINKS.playStoreUrl !== '#';

  if (variant === 'pill') {
    return (
      <div
        className={`flex flex-wrap gap-3 ${centered ? 'justify-center' : ''} ${className}`}
        aria-label="Download CodSync"
      >
        <a
          href={iosLive ? CODSYNC_LINKS.appStoreUrl : '#'}
          target={iosLive ? '_blank' : undefined}
          rel={iosLive ? 'noopener noreferrer' : undefined}
          onClick={(e) => handleStoreClick(e, 'ios')}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#09090b] px-5 py-3 text-sm font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_12px_28px_rgba(255,161,22,0.18)]"
          aria-label="Download on App Store"
        >
          <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
          </svg>
          <span>Download on App Store</span>
        </a>

        <a
          href={androidLive ? CODSYNC_LINKS.playStoreUrl : '#'}
          target={androidLive ? '_blank' : undefined}
          rel={androidLive ? 'noopener noreferrer' : undefined}
          onClick={(e) => handleStoreClick(e, 'android')}
          className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink shadow-lg transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-elevated"
          aria-label="Get it on Google Play"
        >
          <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#00F076" d="M3.6 2.3c-.4.4-.6 1-.6 1.7v16c0 .7.2 1.3.6 1.7l.1.1 9-9v-.2l-9-9-.1.1z" />
            <path fill="#FFC900" d="M15.7 15.8l-3-3v-.2l3-3 .1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1 0z" />
            <path fill="#FF3A44" d="M15.8 15.7l-3.1-3.1-9.1 9.1c.3.3.9.4 1.5 0l10.7-6z" />
            <path fill="#00D2FF" d="M15.8 8.3L5.1 2.3c-.6-.4-1.2-.3-1.5 0l9.1 9.1 3.1-3.1z" />
          </svg>
          <span>Get it on Google Play</span>
        </a>
      </div>
    );
  }

  const badgeClass =
    'inline-flex items-center gap-3 rounded-xl border px-4 py-2.5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand bg-[var(--badge-bg)] text-[var(--badge-ink)] border-[var(--badge-border)]';

  return (
    <div className={`flex flex-wrap gap-3 ${centered ? 'justify-center' : ''} ${className}`} aria-label="Download CodSync">
      <a
        href={iosLive ? CODSYNC_LINKS.appStoreUrl : '#'}
        target={iosLive ? '_blank' : undefined}
        rel={iosLive ? 'noopener noreferrer' : undefined}
        onClick={(e) => handleStoreClick(e, 'ios')}
        className={badgeClass}
        aria-label="Download on the App Store"
      >
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[10px] font-medium tracking-wide opacity-80">Download on the</span>
          <span className="text-[15px] font-bold tracking-tight">App Store</span>
        </span>
      </a>

      <a
        href={androidLive ? CODSYNC_LINKS.playStoreUrl : '#'}
        target={androidLive ? '_blank' : undefined}
        rel={androidLive ? 'noopener noreferrer' : undefined}
        onClick={(e) => handleStoreClick(e, 'android')}
        className={badgeClass}
        aria-label="Get it on Google Play"
      >
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#00F076" d="M3.6 2.3c-.4.4-.6 1-.6 1.7v16c0 .7.2 1.3.6 1.7l.1.1 9-9v-.2l-9-9-.1.1z" />
          <path fill="#FFC900" d="M15.7 15.8l-3-3v-.2l3-3 .1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1 0z" />
          <path fill="#FF3A44" d="M15.8 15.7l-3.1-3.1-9.1 9.1c.3.3.9.4 1.5 0l10.7-6z" />
          <path fill="#00D2FF" d="M15.8 8.3L5.1 2.3c-.6-.4-1.2-.3-1.5 0l9.1 9.1 3.1-3.1z" />
        </svg>
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[10px] font-medium tracking-wide opacity-80">GET IT ON</span>
          <span className="text-[15px] font-bold tracking-tight">Google Play</span>
        </span>
      </a>
    </div>
  );
}
