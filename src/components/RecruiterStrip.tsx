import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { Briefcase, MapPin, Languages, Download, Mail, Linkedin, Github } from 'lucide-react';

export const RecruiterStrip: React.FC = () => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const cardBg = isDark ? '#111111' : '#FFFFFF';
  const labelColor = isDark ? '#D4D4D4' : '#444444';

  return (
    <section
      aria-label="Recruiter quick summary"
      className="py-6 px-4 sm:px-6 md:px-10 border-b-[3px]"
      style={{
        backgroundColor: isDark ? '#1A1A1A' : '#F7F7F7',
        borderColor: ink,
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* 1. Role */}
          <div
            className="p-3.5 flex items-start gap-3"
            style={{
              background: cardBg,
              border: `3px solid ${ink}`,
              borderRadius: '10px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
              color: ink,
            }}
          >
            <span
              className="w-8 h-8 flex items-center justify-center shrink-0"
              style={{
                background: '#FFD84D',
                border: `2px solid ${ink}`,
                borderRadius: '6px',
                color: '#111111',
              }}
            >
              <Briefcase className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="font-poppins font-bold text-[11px] uppercase tracking-wider" style={{ color: labelColor }}>
                Role
              </p>
              <p className="font-poppins font-bold text-xs leading-snug mt-0.5">
                {PORTFOLIO_DATA.recruiterRole}
              </p>
            </div>
          </div>

          {/* 2. Location */}
          <div
            className="p-3.5 flex items-start gap-3"
            style={{
              background: cardBg,
              border: `3px solid ${ink}`,
              borderRadius: '10px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
              color: ink,
            }}
          >
            <span
              className="w-8 h-8 flex items-center justify-center shrink-0"
              style={{
                background: '#6FE8E0',
                border: `2px solid ${ink}`,
                borderRadius: '6px',
                color: '#111111',
              }}
            >
              <MapPin className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="font-poppins font-bold text-[11px] uppercase tracking-wider" style={{ color: labelColor }}>
                Location
              </p>
              <p className="font-poppins font-bold text-xs leading-snug mt-0.5">
                {PORTFOLIO_DATA.recruiterLocation}
              </p>
            </div>
          </div>

          {/* 3. Languages */}
          <div
            className="p-3.5 flex items-start gap-3"
            style={{
              background: cardBg,
              border: `3px solid ${ink}`,
              borderRadius: '10px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
              color: ink,
            }}
          >
            <span
              className="w-8 h-8 flex items-center justify-center shrink-0"
              style={{
                background: '#A8F5A2',
                border: `2px solid ${ink}`,
                borderRadius: '6px',
                color: '#111111',
              }}
            >
              <Languages className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="font-poppins font-bold text-[11px] uppercase tracking-wider" style={{ color: labelColor }}>
                Languages
              </p>
              <p className="font-poppins font-bold text-xs leading-snug mt-0.5">
                {PORTFOLIO_DATA.languages.join(', ')}
              </p>
            </div>
          </div>

          {/* 4. Quick Action Buttons */}
          <div
            className="p-3.5 flex flex-col justify-between gap-2"
            style={{
              background: cardBg,
              border: `3px solid ${ink}`,
              borderRadius: '10px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
              color: ink,
            }}
          >
            {/* NOTE: Put your final resume file at public/resume.pdf */}
            <a
              href="/resume.pdf"
              download="Bharath_Kalyan_Resume.pdf"
              className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 font-poppins font-bold text-xs btn-press"
              style={{
                background: '#FFD84D',
                border: `2px solid ${ink}`,
                borderRadius: '6px',
                boxShadow: `2px 2px 0px ${shadowColor}`,
                color: '#111111',
              }}
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume
            </a>

            <div className="grid grid-cols-3 gap-1.5">
              <a
                href={`mailto:${PORTFOLIO_DATA.email}`}
                className="flex items-center justify-center gap-1 px-2 py-1.5 font-poppins font-bold text-[11px] btn-press"
                style={{
                  background: '#6FE8E0',
                  border: `2px solid ${ink}`,
                  borderRadius: '6px',
                  color: '#111111',
                }}
              >
                <Mail className="w-3 h-3 shrink-0" />
                <span>Email</span>
              </a>
              <a
                href={PORTFOLIO_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 px-2 py-1.5 font-poppins font-bold text-[11px] btn-press"
                style={{
                  background: isDark ? '#222222' : '#F5F5F5',
                  border: `2px solid ${ink}`,
                  borderRadius: '6px',
                  color: ink,
                }}
              >
                <Linkedin className="w-3 h-3 shrink-0" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PORTFOLIO_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 px-2 py-1.5 font-poppins font-bold text-[11px] btn-press"
                style={{
                  background: isDark ? '#222222' : '#F5F5F5',
                  border: `2px solid ${ink}`,
                  borderRadius: '6px',
                  color: ink,
                }}
              >
                <Github className="w-3 h-3 shrink-0" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
