'use client';

import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  showLabel = false,
  className = '',
}) => {
  const { isDark, toggleTheme } = useTheme();
  const label = `Switch to ${isDark ? 'light' : 'dark'} mode`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`group inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-2.5 text-foreground transition-[background-color,border-color,transform] duration-200 hover:bg-surface-hover active:scale-95 ${className}`}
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
