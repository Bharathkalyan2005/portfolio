import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { ThemeToggle } from './ThemeToggle';
import { FileText, Sparkles, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { theme } = useTheme();

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-lg border-b border-white/5 bg-[#0A0E12]/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        {/* Brand / Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#7DF9FF] to-[#4C7CF0] flex items-center justify-center text-[#0A0E12] font-black font-mono text-sm shadow-[0_0_12px_rgba(125,249,255,0.4)]">
            BK
          </div>
          <span className="font-mono font-bold text-white text-sm tracking-tight group-hover:text-[#7DF9FF] transition">
            {PORTFOLIO_DATA.name}
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs md:text-sm font-medium uppercase tracking-wider text-[#B8C4D9]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#7DF9FF] transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Actions: Theme Toggle + GitHub Link + Resume Button */}
        <div className="flex items-center gap-3 sm:gap-4">
          <ThemeToggle />

          <a
            href={PORTFOLIO_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full glass-panel border border-white/10 text-gray-300 hover:text-[#7DF9FF] hover:border-[#7DF9FF]/40 hover:bg-[#7DF9FF]/10 transition-all duration-200"
            title="GitHub Profile"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenResume}
            className="group flex items-center gap-2 px-4 py-2 rounded-full border border-[#7DF9FF]/40 text-[#B8C4D9] hover:bg-[#7DF9FF]/10 hover:border-[#7DF9FF] hover:text-[#7DF9FF] text-xs font-mono font-medium tracking-wider transition-all duration-200"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Resume</span>
          </button>
        </div>
      </div>
    </header>
  );
};
