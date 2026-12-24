import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Github, Download } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const { isDark, setTheme } = useTheme();

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
  ];

  const inkColor = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  return (
    <header
      className="sticky top-0 z-50 w-full border-b-[3px] border-ink"
      style={{ backgroundColor: isDark ? '#111111' : '#FFFFFF' }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-3 flex items-center justify-between gap-4">
        
        {/* Left: BK Logo Badge */}
        <a href="#" className="flex items-center gap-3 shrink-0">
          <div
            className="w-10 h-10 flex items-center justify-center font-poppins font-black text-sm text-ink"
            style={{
              background: '#6FE8E0',
              border: `3px solid ${inkColor}`,
              borderRadius: '8px',
              boxShadow: `3px 3px 0px ${shadowColor}`,
            }}
          >
            BK
          </div>
          {/* Tagline badge */}
          <div
            className="hidden sm:flex items-center px-3 py-1 text-xs font-bold text-ink"
            style={{
              background: '#FFFFFF',
              border: `2px solid ${inkColor}`,
              borderRadius: '8px',
              boxShadow: `3px 3px 0px ${shadowColor}`,
              color: inkColor,
            }}
          >
            Full-Stack & AI Dev
          </div>
        </a>

        {/* Center: Nav Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-poppins font-bold text-sm transition-colors duration-200"
              style={{ color: inkColor }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = '#6FE8E0'; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = inkColor; }}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right: Get in Touch + GitHub + Dark Mode Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Get in Touch button */}
          <a
            href="#contact"
            className="hidden sm:flex items-center gap-2 px-4 py-2 font-poppins font-bold text-sm text-ink btn-press"
            style={{
              background: '#6FE8E0',
              border: `3px solid ${inkColor}`,
              borderRadius: '8px',
              boxShadow: `6px 6px 0px ${shadowColor}`,
              color: '#111111',
            }}
          >
            Get in Touch
          </a>

          {/* GitHub icon */}
          <a
            href={PORTFOLIO_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="flex items-center justify-center w-9 h-9 btn-press"
            style={{
              background: isDark ? '#222222' : '#FFFFFF',
              border: `2px solid ${inkColor}`,
              borderRadius: '8px',
              boxShadow: `3px 3px 0px ${shadowColor}`,
              color: inkColor,
            }}
          >
            <Github className="w-4 h-4" />
          </a>

          {/* Dark mode toggle */}
          <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label="Toggle dark mode"
            className="flex items-center justify-center w-9 h-9 btn-press"
            style={{
              background: isDark ? '#FFD84D' : '#111111',
              border: `2px solid ${inkColor}`,
              borderRadius: '8px',
              boxShadow: `3px 3px 0px ${shadowColor}`,
              color: isDark ? '#111111' : '#FFFFFF',
            }}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Resume download link */}
          <a
            href="/resume.pdf"
            download="Bharath_Kalyan_Resume.pdf"
            className="hidden lg:flex items-center gap-1.5 px-3 py-2 font-poppins font-bold text-xs btn-press"
            style={{
              background: '#FFD84D',
              border: `2px solid ${inkColor}`,
              borderRadius: '8px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
              color: '#111111',
            }}
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>
        </div>
      </div>
    </header>
  );
};
