import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Github, Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const { isDark, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
  ];

  const inkColor = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b-[3px]"
      style={{
        backgroundColor: isDark ? '#111111' : '#FFFFFF',
        borderColor: inkColor,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10 py-3 flex items-center justify-between gap-2 lg:gap-4">
        {/* Left: BK Logo Badge */}
        <a
          href="#"
          aria-label="Bharath Kalyan Home"
          className="flex items-center gap-3 shrink-0"
        >
          <div
            className="w-10 h-10 flex items-center justify-center font-poppins font-black text-sm"
            style={{
              background: '#6FE8E0',
              border: `3px solid ${inkColor}`,
              borderRadius: '8px',
              boxShadow: `3px 3px 0px ${shadowColor}`,
              color: '#111111',
            }}
          >
            BK
          </div>
          {/* Tagline badge (shown on lg+ so 768px tablet navbar stays uncrowded) */}
          <div
            className="hidden lg:flex items-center px-3 py-1 text-xs font-bold"
            style={{
              background: isDark ? '#222222' : '#FFFFFF',
              border: `2px solid ${inkColor}`,
              borderRadius: '8px',
              boxShadow: `3px 3px 0px ${shadowColor}`,
              color: inkColor,
            }}
          >
            Full-Stack & AI Dev
          </div>
        </a>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-3.5 lg:gap-6" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-poppins font-bold text-xs lg:text-sm transition-colors duration-200 hover:underline underline-offset-4 whitespace-nowrap"
              style={{ color: inkColor }}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right: Actions + Mobile Hamburger */}
        <div className="flex items-center gap-1.5 lg:gap-2 shrink-0">
          {/* Get in Touch button (tablet/desktop) */}
          <a
            href="#contact"
            className="hidden md:flex items-center gap-1.5 px-3 lg:px-4 py-2 font-poppins font-bold text-xs lg:text-sm btn-press whitespace-nowrap"
            style={{
              background: '#6FE8E0',
              border: `3px solid ${inkColor}`,
              borderRadius: '8px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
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
            aria-label="Open Bharath Kalyan GitHub profile"
            title="GitHub"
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
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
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

          {/* Resume download link (desktop) — NOTE: Put your final resume PDF at public/resume.pdf */}
          <a
            href="/resume.pdf"
            download="Bharath_Kalyan_Resume.pdf"
            className="hidden md:flex items-center gap-1.5 px-3 py-2 font-poppins font-bold text-xs btn-press"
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

          {/* Mobile Hamburger Button (< 768px) */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            className="flex md:hidden items-center justify-center w-9 h-9 btn-press"
            style={{
              background: '#FFD84D',
              border: `2px solid ${inkColor}`,
              borderRadius: '8px',
              boxShadow: `3px 3px 0px ${shadowColor}`,
              color: '#111111',
            }}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (< 768px) */}
      {isMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t-[3px] px-4 py-4 space-y-3"
          style={{
            backgroundColor: isDark ? '#1A1A1A' : '#F7F7F7',
            borderColor: inkColor,
          }}
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="px-3 py-2.5 font-poppins font-bold text-sm"
                style={{
                  background: isDark ? '#111111' : '#FFFFFF',
                  border: `2px solid ${inkColor}`,
                  borderRadius: '8px',
                  boxShadow: `3px 3px 0px ${shadowColor}`,
                  color: inkColor,
                }}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {/* NOTE: Put your final resume PDF at public/resume.pdf */}
            <a
              href="/resume.pdf"
              download="Bharath_Kalyan_Resume.pdf"
              onClick={closeMenu}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 font-poppins font-bold text-xs btn-press"
              style={{
                background: '#FFD84D',
                border: `2px solid ${inkColor}`,
                borderRadius: '8px',
                boxShadow: `3px 3px 0px ${shadowColor}`,
                color: '#111111',
              }}
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 font-poppins font-bold text-xs btn-press"
              style={{
                background: '#6FE8E0',
                border: `2px solid ${inkColor}`,
                borderRadius: '8px',
                boxShadow: `3px 3px 0px ${shadowColor}`,
                color: '#111111',
              }}
            >
              Get in Touch
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
