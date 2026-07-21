import React from 'react';
import { useTheme, Theme } from '../context/ThemeContext';
import { Terminal, Activity, BookOpen } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const themes: { id: Theme; label: string; icon: React.ReactNode }[] = [
    { id: 'signal', label: 'Signal', icon: <Terminal className="w-3.5 h-3.5" /> },
    { id: 'pulse', label: 'Pulse', icon: <Activity className="w-3.5 h-3.5" /> },
    { id: 'ledger', label: 'Ledger', icon: <BookOpen className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-inner">
      {themes.map((t) => {
        const isActive = theme === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-300 ${
              isActive
                ? t.id === 'signal'
                  ? 'bg-[#7DF9FF]/20 text-[#7DF9FF] border border-[#7DF9FF]/40 shadow-[0_0_12px_rgba(125,249,255,0.3)]'
                  : t.id === 'pulse'
                  ? 'bg-[#FF6B9D]/20 text-[#FF6B9D] border border-[#FF6B9D]/40 shadow-[0_0_12px_rgba(255,107,157,0.3)]'
                  : 'bg-[#1C1B19] text-[#F7F5F0] border border-[#1C1B19]'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
            title={`Switch to ${t.label} theme`}
          >
            {t.icon}
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
};
