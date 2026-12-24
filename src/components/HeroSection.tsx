import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import {
  Code2, Database, Atom, Brain, BarChart3,
  Terminal, Send, ExternalLink, MapPin, Zap, Layers, Sparkles
} from 'lucide-react';

interface HeroSectionProps {
  onContactClick: () => void;
}

const heroSkillPills = [
  { name: 'Generative AI', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { name: 'RAG', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { name: 'Machine Learning', icon: <Brain className="w-3.5 h-3.5" /> },
  { name: 'Python', icon: <Code2 className="w-3.5 h-3.5" /> },
  { name: 'FastAPI', icon: <Zap className="w-3.5 h-3.5" /> },
  { name: 'PostgreSQL', icon: <Database className="w-3.5 h-3.5" /> },
  { name: 'Next.js', icon: <Layers className="w-3.5 h-3.5" /> },
  { name: 'React', icon: <Atom className="w-3.5 h-3.5" /> },
  { name: 'Power BI', icon: <BarChart3 className="w-3.5 h-3.5" /> },
];

// SVG curly arrow for annotation
const CurlyArrow: React.FC<{ stroke: string }> = ({ stroke }) => (
  <svg
    width="52"
    height="40"
    viewBox="0 0 52 40"
    fill="none"
    className="inline-block"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4 36 C8 20, 26 4, 44 8"
      stroke={stroke}
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M38 4 L44 8 L40 14"
      stroke={stroke}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

// Peeled corner effect
const PeeledCorner: React.FC = () => (
  <div
    className="absolute top-0 right-0 w-10 h-10 sm:w-12 sm:h-12 z-10"
    aria-hidden="true"
    style={{
      background: 'linear-gradient(225deg, #FFD84D 45%, transparent 45%)',
      borderTop: '3px solid #111111',
      borderRight: '3px solid #111111',
      borderTopRightRadius: '8px',
    }}
  />
);

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const accentText = isDark ? '#6FE8E0' : '#0F766E';

  return (
    <section
      className="relative flex flex-col justify-center overflow-hidden bg-dots pt-8 pb-16 md:pt-10 md:pb-20"
    >
      {/* MAIN TWO-COLUMN LAYOUT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* ---- LEFT COLUMN (Text first on mobile & desktop) ---- */}
          <div className="space-y-5 order-1">
            {/* Hi there line */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-hand text-2xl font-bold"
              style={{ color: accentText }}
            >
              Hi there! 👋
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-poppins font-black leading-tight"
              style={{
                fontSize: 'clamp(2.4rem, 6vw, 4.25rem)',
                color: ink,
                lineHeight: 1.05,
              }}
            >
              I'm Bharath
              <br />
              <span
                style={{
                  background: '#FFD84D',
                  color: '#111111',
                  padding: '0 8px',
                  display: 'inline-block',
                  transform: 'rotate(-1deg)',
                  border: `3px solid ${ink}`,
                  borderRadius: '6px',
                  boxShadow: `4px 4px 0px ${shadowColor}`,
                }}
              >
                Kalyan.
              </span>
            </motion.h1>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="font-poppins text-sm sm:text-base md:text-lg leading-relaxed max-w-lg"
              style={{ color: isDark ? '#E0E0E0' : '#333333' }}
            >
              Based in Nellore, India, I'm a Computer Science (AI & ML) undergrad focused on Generative AI, RAG systems, and machine learning. I build LLM-powered applications, predictive models, and full-stack AI products.
            </motion.p>

            {/* Availability & Relocation Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3.5 py-2 font-poppins font-bold text-xs sm:text-sm max-w-full"
              style={{
                background: '#A8F5A2',
                border: `2px solid ${ink}`,
                borderRadius: '8px',
                boxShadow: `4px 4px 0px ${shadowColor}`,
                color: '#111111',
              }}
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{PORTFOLIO_DATA.availability}</span>
            </motion.div>

            {/* Buttons Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex items-center gap-3 sm:gap-4 flex-wrap"
            >
              {/* Mobile-only CTA (hidden on md+ since Navbar has Get in Touch) */}
              <button
                type="button"
                onClick={onContactClick}
                className="flex md:hidden items-center gap-2 px-5 py-2.5 font-poppins font-bold text-sm btn-press"
                style={{
                  background: '#6FE8E0',
                  border: `3px solid ${ink}`,
                  borderRadius: '10px',
                  boxShadow: `4px 4px 0px ${shadowColor}`,
                  color: '#111111',
                }}
              >
                <Send className="w-4 h-4" />
                Get in Touch!
              </button>

              {/* Projects link with handwritten annotation */}
              <div className="relative flex items-center gap-1">
                <a
                  href="#projects"
                  className="flex items-center gap-2 px-5 py-2.5 sm:py-3 font-poppins font-bold text-sm btn-press"
                  style={{
                    background: isDark ? '#222222' : '#FFFFFF',
                    border: `3px solid ${ink}`,
                    borderRadius: '10px',
                    boxShadow: `5px 5px 0px ${shadowColor}`,
                    color: ink,
                  }}
                >
                  <ExternalLink className="w-4 h-4" />
                  My Projects
                </a>
                {/* Handwritten annotation */}
                <div className="hidden sm:flex items-center gap-1 ml-2">
                  <CurlyArrow stroke={ink} />
                  <span
                    className="font-hand text-base font-bold"
                    style={{
                      color: isDark ? '#FFD84D' : '#111111',
                      transform: 'rotate(-5deg)',
                      display: 'inline-block',
                    }}
                  >
                    See my work →
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Skill Pills Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-2 pt-1"
            >
              {heroSkillPills.map((pill) => (
                <div
                  key={pill.name}
                  className="skill-pill font-poppins"
                  style={{
                    background: isDark ? '#222222' : '#FFFFFF',
                    border: `2px solid ${ink}`,
                    borderRadius: '8px',
                    boxShadow: `3px 3px 0px ${shadowColor}`,
                    color: ink,
                  }}
                >
                  <span style={{ color: accentText }}>{pill.icon}</span>
                  {pill.name}
                </div>
              ))}
            </motion.div>
          </div>

          {/* ---- RIGHT COLUMN: Avatar Card (below text on mobile) ---- */}
          <motion.div
            className="relative flex flex-col items-center justify-center order-2 pt-2 lg:pt-0"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <div className="relative flex justify-center items-center">
              {/* Top-left: Code badge */}
              <motion.div
                className="absolute -top-3 left-0 sm:-left-4 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center font-poppins font-black text-xs"
                aria-hidden="true"
                style={{
                  background: '#6FE8E0',
                  border: `3px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `4px 4px 0px ${shadowColor}`,
                  transform: 'rotate(-12deg)',
                }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span style={{ fontSize: '0.95rem', color: '#111111' }}>&lt;/&gt;</span>
              </motion.div>

              {/* Bottom-left: Database icon */}
              <motion.div
                className="absolute -bottom-3 left-0 sm:-left-3 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center"
                aria-hidden="true"
                style={{
                  background: '#6FE8E0',
                  border: `3px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `4px 4px 0px ${shadowColor}`,
                  transform: 'rotate(8deg)',
                }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <Database className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#111111' }} />
              </motion.div>

              {/* Bottom-right: Terminal icon */}
              <motion.div
                className="absolute -bottom-2 right-0 sm:-right-4 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center"
                aria-hidden="true"
                style={{
                  background: '#FFD84D',
                  border: `3px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `4px 4px 0px ${shadowColor}`,
                  transform: 'rotate(-8deg)',
                }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <Terminal className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#111111' }} />
              </motion.div>

              {/* Main Avatar Sticker Card */}
              <div
                className="relative w-64 h-72 sm:w-80 sm:h-[21rem]"
                style={{
                  transform: 'rotate(-2deg)',
                  background: '#6FE8E0',
                  border: `4px solid ${ink}`,
                  borderRadius: '12px',
                  boxShadow: `8px 8px 0px ${shadowColor}`,
                  overflow: 'hidden',
                }}
              >
                <PeeledCorner />
                <img
                  src="/avatar.jpg"
                  alt="Illustrated portrait of Chapala Bharath Kalyan, Generative AI and AI/ML Developer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Centered below-card badge (never overflows at 360px/390px) */}
            <motion.div
              className="mt-5 px-4 py-2 font-poppins font-bold text-xs text-center max-w-full"
              style={{
                background: '#A8F5A2',
                border: `2px solid ${ink}`,
                borderRadius: '8px',
                boxShadow: `4px 4px 0px ${shadowColor}`,
                color: '#111111',
                transform: 'rotate(1deg)',
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              🤖 Generative AI & ML Developer
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 w-full mt-10 md:mt-12"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PORTFOLIO_DATA.stats.map((stat, i) => (
            <div
              key={stat.label}
              className="p-3.5 sm:p-4 text-center"
              style={{
                background: i % 2 === 0 ? '#FFD84D' : '#6FE8E0',
                border: `3px solid ${ink}`,
                borderRadius: '10px',
                boxShadow: `5px 5px 0px ${shadowColor}`,
              }}
            >
              <p className="font-poppins font-black text-2xl sm:text-3xl" style={{ color: '#111111' }}>
                {stat.value}
                {stat.suffix}
              </p>
              <p className="font-poppins font-semibold text-xs mt-1" style={{ color: '#111111' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Torn paper SVG at bottom */}
      <div className="torn-paper-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,20 L40,35 L80,18 L130,40 L180,22 L230,38 L280,16 L340,42 L390,20 L440,36 L490,15 L540,38 L590,22 L640,40 L690,18 L740,35 L790,20 L850,38 L900,15 L950,40 L1000,22 L1060,36 L1110,18 L1160,40 L1210,20 L1270,38 L1320,16 L1380,35 L1440,22 L1440,60 L0,60 Z"
            fill={isDark ? '#1A1A1A' : '#E5E5E5'}
          />
        </svg>
      </div>
    </section>
  );
};
