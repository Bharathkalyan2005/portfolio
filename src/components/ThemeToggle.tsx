import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const { isDark, setTheme } = useTheme();

  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label="Toggle theme"
      className="flex items-center justify-center w-9 h-9 btn-press font-poppins font-bold text-xs"
      style={{
        background: isDark ? '#FFD84D' : '#111111',
        border: `2px solid ${ink}`,
        borderRadius: '8px',
        boxShadow: `3px 3px 0px ${shadowColor}`,
        color: isDark ? '#111111' : '#FFFFFF',
      }}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
};
