'use client';

import React, { useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

const DARK_START = 18 * 60 + 30; // 6:30 PM in minutes
const LIGHT_START = 6 * 60 + 30; // 6:30 AM in minutes
const STORAGE_KEY = 'theme-schedule-period';

const getSchedule = () => {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const shouldBeDark = minutes >= DARK_START || minutes < LIGHT_START;

  // Shift back 6.5 hours so one whole night (6:30 PM to 6:30 AM) has the same date
  const shifted = new Date(now.getTime() - LIGHT_START * 60 * 1000);
  const period = `${shifted.toDateString()}-${shouldBeDark ? 'night' : 'day'}`;

  return { shouldBeDark, period };
};

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  showLabel = false,
  className = '',
}) => {
  const { isDark, toggleTheme } = useTheme();
  const label = `Switch to ${isDark ? 'light' : 'dark'} mode`;

  useEffect(() => {
    const syncTheme = () => {
      const { shouldBeDark, period } = getSchedule();

      // Already applied for this period, so keep the user's manual choice
      if (localStorage.getItem(STORAGE_KEY) === period) return;

      localStorage.setItem(STORAGE_KEY, period);
      if (isDark !== shouldBeDark) toggleTheme();
    };

    // Small delay lets ThemeContext load its saved theme first
    const timeout = setTimeout(syncTheme, 0);
    // Check regularly in case the page stays open across 6:30
    const interval = setInterval(syncTheme, 30 * 1000);
    // Check again when the user returns to the tab
    document.addEventListener('visibilitychange', syncTheme);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
      document.removeEventListener('visibilitychange', syncTheme);
    };
  }, [isDark, toggleTheme]);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`group inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-3 text-foreground transition-[background-color,border-color,transform] duration-200 hover:bg-surface-hover active:scale-95 ${className}`}
    >
      <span className="relative flex h-4 w-4 items-center justify-center" aria-hidden="true">
        <Sun
          className={`absolute h-4 w-4 transition-[opacity,transform] duration-300 ${
            isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
          }`}
        />
        <Moon
          className={`absolute h-4 w-4 transition-[opacity,transform] duration-300 ${
            isDark ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
          }`}
        />
      </span>
      {showLabel && (
        <span className="text-xs font-semibold">
          {isDark ? 'Light mode' : 'Dark mode'}
        </span>
      )}
    </button>
  );
};