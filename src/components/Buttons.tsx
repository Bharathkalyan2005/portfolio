import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { ArrowRight, Send, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  icon?: boolean;
}

export const ContactButton: React.FC<ButtonProps> = ({ children, icon = true, onClick, className = "", ...props }) => {
  const { isDark } = useTheme();

  const handleConfetti = (e: React.MouseEvent<HTMLButtonElement>) => {
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#FFD84D', '#6FE8E0', '#A8F5A2', '#FFB3D1']
    });
    if (onClick) onClick(e);
  };

  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  return (
    <button
      onClick={handleConfetti}
      className={`btn-press group relative inline-flex items-center justify-center gap-2 font-poppins font-bold text-xs sm:text-sm ${className}`}
      style={{
        background: '#6FE8E0',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `6px 6px 0px ${shadowColor}`,
        color: '#111111',
        padding: '12px 24px',
      }}
      {...props}
    >
      <span>{children}</span>
      {icon && <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />}
    </button>
  );
};

export const GhostButton: React.FC<ButtonProps> = ({ children, icon = true, className = "", ...props }) => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  return (
    <button
      className={`btn-press group inline-flex items-center justify-center gap-2 font-poppins font-bold text-xs sm:text-sm ${className}`}
      style={{
        background: isDark ? '#222222' : '#FFFFFF',
        border: `3px solid ${ink}`,
        borderRadius: '10px',
        boxShadow: `6px 6px 0px ${shadowColor}`,
        color: ink,
        padding: '12px 24px',
      }}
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
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn-press group inline-flex items-center gap-2 font-poppins font-bold text-xs ${className}`}
        style={{
          background: '#FFD84D',
          border: `2px solid ${ink}`,
          borderRadius: '8px',
          boxShadow: `4px 4px 0px ${shadowColor}`,
          color: '#111111',
          padding: '8px 16px',
        }}
      >
        <span>{children}</span>
        <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    );
  }

  return (
    <button
      className={`btn-press group inline-flex items-center gap-2 font-poppins font-bold text-xs ${className}`}
      style={{
        background: '#FFD84D',
        border: `2px solid ${ink}`,
        borderRadius: '8px',
        boxShadow: `4px 4px 0px ${shadowColor}`,
        color: '#111111',
        padding: '8px 16px',
      }}
      {...props}
    >
      <span>{children}</span>
      <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
};
