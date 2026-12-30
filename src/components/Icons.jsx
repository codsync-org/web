export function PlatformIcon({ name }) {
  switch (name) {
    case 'leetcode':
      return (
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none">
          <path
            d="M13.5 4.2 7.3 10.4a3.2 3.2 0 0 0 0 4.5l4.4 4.4a3.2 3.2 0 0 0 4.5 0l2.1-2.1"
            stroke="#FFA116"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M10.4 13.6h8.2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'codeforces':
      return (
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none">
          <rect x="3.5" y="10" width="4.2" height="10" rx="1.3" fill="#FFC01E" />
          <rect x="9.9" y="4.5" width="4.2" height="15.5" rx="1.3" fill="#60A5FA" />
          <rect x="16.3" y="12.5" width="4.2" height="7.5" rx="1.3" fill="#EF4743" />
        </svg>
      );
    case 'codechef':
      return (
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none">
          <path d="M7.5 11.2a4.5 4.5 0 0 1 9 0v1.3H7.5z" stroke="#D4A57E" strokeWidth="2" />
          <path
            d="M6 12.5h12l-1 6.2a1.6 1.6 0 0 1-1.6 1.3H8.6A1.6 1.6 0 0 1 7 18.7z"
            stroke="#D4A57E"
            strokeWidth="2"
          />
        </svg>
      );
    case 'gfg':
      return (
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none">
          <path
            d="M11 8.4A4.4 4.4 0 1 0 11 15.6h-2.5v-2.4H11"
            stroke="#00B8A3"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M13 8.4a4.4 4.4 0 1 1 0 7.2h2.5v-2.4H13"
            stroke="#00B8A3"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'hackerrank':
      return (
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none">
          <polygon points="12,2.8 20,7.4 20,16.6 12,21.2 4,16.6 4,7.4" stroke="#34D399" strokeWidth="1.9" />
          <path d="M9 8.5v7M15 8.5v7M9 12h6" stroke="#34D399" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'atcoder':
    default:
      return (
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none">
          <path d="M12 4.2 4.8 19h3.4l3.8-8.2 3.8 8.2h3.4z" fill="currentColor" />
          <path d="M8.8 14.8h6.4" stroke="#FFA116" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function FeatureIcon({ name }) {
  switch (name) {
    case 'pulse':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12h4l3-7 4 14 3-7h4" />
        </svg>
      );
    case 'analytics':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 3v18h18M7 15l4-4 3 3 5-6" />
        </svg>
      );
    case 'contests':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M8 2v4M16 2v4" />
        </svg>
      );
    case 'verify':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4" />
        </svg>
      );
    case 'leaderboard':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z" />
        </svg>
      );
    case 'sync':
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8" />
        </svg>
      );
  }
}
