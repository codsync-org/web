import { createContext, useContext, useEffect, useRef, useState } from 'react';

const THEME_STORAGE_KEY = 'codsync.web.theme';
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [toast, setToast] = useState({ message: '', visible: false });
  const timerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const showToast = (message) => {
    setToast({ message, visible: true });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3600);
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, showToast }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-line bg-elevated px-4 py-3 text-sm font-medium text-ink shadow-2xl transition-all duration-200 ${
          toast.visible
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        {toast.message}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
