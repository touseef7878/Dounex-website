"use client";
import { useTheme } from './ThemeProvider';
import { Sun, Moon } from 'lucide-react';
import { useCallback } from 'react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const handleClick = useCallback(() => {
    toggleTheme();
  }, [toggleTheme]);

  return (
    <button
      onClick={handleClick}
      aria-label="Toggle light/dark theme"
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--color-foreground)',
      }}
    >
      {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
}
