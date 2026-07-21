import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { ArrowRight, Send, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  icon?: boolean;
}

export const ContactButton: React.FC<ButtonProps> = ({ children, icon = true, onClick, className = "", ...props }) => {
  const { theme } = useTheme();

  const handleConfetti = (e: React.MouseEvent<HTMLButtonElement>) => {
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#7DF9FF', '#4C7CF0', '#FF6B9D', '#12D8FA']
    });
    if (onClick) onClick(e);
  };

  let themeStyles = "bg-gradient-to-r from-[#0B3D91] via-[#4C7CF0] to-[#7DF9FF] text-white shadow-[0px_4px_16px_rgba(76,124,240,0.35)] hover:shadow-[0px_6px_24px_rgba(125,249,255,0.45)]";

  if (theme === 'pulse') {
    themeStyles = "bg-gradient-to-r from-[#FF6B9D] via-[#C471ED] to-[#12D8FA] text-white shadow-[0px_4px_20px_rgba(196,113,237,0.4)] hover:shadow-[0px_6px_28px_rgba(255,107,157,0.5)]";
  } else if (theme === 'ledger') {
    themeStyles = "bg-[#1C1B19] text-[#F7F5F0] hover:bg-[#B14B2C] hover:text-white shadow-md";
  }

  return (
    <button
      onClick={handleConfetti}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 sm:px-9 sm:py-4 text-xs sm:text-sm font-semibold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 ${themeStyles} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon && <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />}
    </button>
  );
};

export const GhostButton: React.FC<ButtonProps> = ({ children, icon = true, className = "", ...props }) => {
  const { theme } = useTheme();

  let themeStyles = "border-2 border-[#7DF9FF]/40 text-[#B8C4D9] hover:bg-[#7DF9FF]/10 hover:border-[#7DF9FF] hover:text-[#7DF9FF]";

  if (theme === 'pulse') {
    themeStyles = "border-2 border-[#12D8FA]/40 text-[#A8ACB8] hover:bg-[#12D8FA]/10 hover:border-[#12D8FA] hover:text-[#12D8FA]";
  } else if (theme === 'ledger') {
    themeStyles = "border-2 border-[#1C1B19]/30 text-[#1C1B19] hover:bg-[#1C1B19] hover:text-[#F7F5F0]";
  }

  return (
    <button
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-mono font-medium uppercase tracking-wider transition-all duration-200 ${themeStyles} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon && <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />}
    </button>
  );
};

interface LiveProjectButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  href?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({ children, href, className = "", ...props }) => {
  const { theme } = useTheme();

  let themeStyles = "border border-[#7DF9FF]/30 text-[#7DF9FF] hover:bg-[#7DF9FF]/15 hover:border-[#7DF9FF]";

  if (theme === 'pulse') {
    themeStyles = "border border-[#FF6B9D]/30 text-[#FF6B9D] hover:bg-[#FF6B9D]/15 hover:border-[#FF6B9D]";
  } else if (theme === 'ledger') {
    themeStyles = "border border-[#B14B2C] text-[#B14B2C] hover:bg-[#B14B2C] hover:text-white";
  }

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono font-semibold transition-all duration-200 ${themeStyles} ${className}`}
      >
        <span>{children}</span>
        <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    );
  }

  return (
    <button
      className={`group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono font-semibold transition-all duration-200 ${themeStyles} ${className}`}
      {...props}
    >
      <span>{children}</span>
      <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
};
