'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from 'react';

export type Theme = 'light' | 'dark';
export const THEME_STORAGE_KEY = 'thinkable_theme';

interface ThemeContextValue {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function getClientTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getServerTheme(): Theme {
  return 'light';
}

function persistTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this session.
  }
}

function applyTheme(theme: Theme, persist: boolean) {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  if (persist) persistTheme(theme);
  emitChange();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const handleSystemChange = () => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    if (saved !== 'light' && saved !== 'dark') {
      applyTheme(media.matches ? 'dark' : 'light', false);
    }
  };

  media.addEventListener('change', handleSystemChange);

  return () => {
    listeners.delete(listener);
    media.removeEventListener('change', handleSystemChange);
  };
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const theme = useSyncExternalStore(subscribe, getClientTheme, getServerTheme);

  const setTheme = useCallback((nextTheme: Theme) => {
    applyTheme(nextTheme, true);
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(getClientTheme() === 'dark' ? 'light' : 'dark', true);
  }, []);

  const value = useMemo(
    () => ({ theme, isDark: theme === 'dark', toggleTheme, setTheme }),
    [theme, toggleTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
