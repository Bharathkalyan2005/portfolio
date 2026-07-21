import React, { createContext, useContext, useState, useEffect } from 'react';

export type Theme = 'signal' | 'pulse' | 'ledger';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>('signal');

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    const root = document.documentElement;
    root.classList.remove('dark', 'theme-pulse', 'theme-ledger');
    
    if (newTheme === 'pulse') {
      root.classList.add('dark', 'theme-pulse');
    } else if (newTheme === 'ledger') {
      root.classList.add('theme-ledger');
    } else {
      root.classList.add('dark');
    }
  };

  useEffect(() => {
    setTheme('signal');
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
