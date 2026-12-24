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
  { name: 'Next.js', icon: <Layers className="w-3.5 h-3.5" /> },
  { name: 'React', icon: <Atom className="w-3.5 h-3.5" /> },
  { name: 'TypeScript', icon: <Code2 className="w-3.5 h-3.5" /> },
  { name: 'Python', icon: <Code2 className="w-3.5 h-3.5" /> },
  { name: 'FastAPI', icon: <Zap className="w-3.5 h-3.5" /> },
  { name: 'PostgreSQL', icon: <Database className="w-3.5 h-3.5" /> },
  { name: 'RAG', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { name: 'Power BI', icon: <BarChart3 className="w-3.5 h-3.5" /> },
  { name: 'Machine Learning', icon: <Brain className="w-3.5 h-3.5" /> },
];

// SVG curly arrow for annotation
const CurlyArrow: React.FC = () => (
  <svg
    width="52" height="40"
    viewBox="0 0 52 40"
    fill="none"
    className="inline-block"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4 36 C8 20, 26 4, 44 8"
      stroke="#111111"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M38 4 L44 8 L40 14"
      stroke="#111111"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

// Illustrated avatar placeholder — a bold geometric face
const AvatarIllustration: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <svg
    viewBox="0 0 240 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Background rectangle */}
    <rect width="240" height="260" fill="#6FE8E0" />
    
    {/* Body */}
    <rect x="60" y="180" width="120" height="80" rx="12" fill="#111111" />
    {/* Collar */}
    <path d="M90 180 L120 210 L150 180" fill="#FFFFFF" />
    
    {/* Head */}
    <ellipse cx="120" cy="130" rx="70" ry="78" fill="#FDDBB4" />
    
    {/* Hair */}
    <path d="M50 115 C50 60, 190 60, 190 115 L190 95 C190 55, 50 55, 50 95 Z" fill="#2D1B00" />
    
    {/* Eyes */}
    <ellipse cx="96" cy="128" rx="10" ry="11" fill="#FFFFFF" />
    <ellipse cx="144" cy="128" rx="10" ry="11" fill="#FFFFFF" />
    <circle cx="98" cy="130" r="6" fill="#2D1B00" />
    <circle cx="146" cy="130" r="6" fill="#2D1B00" />
    <circle cx="100" cy="128" r="2" fill="#FFFFFF" />
    <circle cx="148" cy="128" r="2" fill="#FFFFFF" />
    
    {/* Eyebrows */}
    <path d="M84 113 Q96 108, 108 113" stroke="#2D1B00" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    <path d="M132 113 Q144 108, 156 113" stroke="#2D1B00" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    
    {/* Nose */}
    <path d="M116 140 Q120 150, 124 140" stroke="#C8A07A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    
    {/* Smile */}
    <path d="M100 160 Q120 174, 140 160" stroke="#D4704A" strokeWidth="3" strokeLinecap="round" fill="none" />
    
    {/* Ears */}
    <ellipse cx="50" cy="135" rx="9" ry="13" fill="#FDDBB4" />
    <ellipse cx="190" cy="135" rx="9" ry="13" fill="#FDDBB4" />

    {/* Stars decoration */}
    <text x="18" y="52" fontSize="20" fill="#FFD84D">★</text>
    <text x="195" y="48" fontSize="16" fill="#FFD84D">✦</text>
    <text x="28" y="210" fontSize="14" fill="#FFD84D">✦</text>
    <text x="200" y="225" fontSize="18" fill="#FFD84D">★</text>
  </svg>
);

// Peeled corner effect
const PeeledCorner: React.FC = () => (
  <div
    className="absolute top-0 right-0 w-12 h-12 z-10"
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

  return (
    <section
      className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden bg-dots"
      style={{ paddingTop: '60px', paddingBottom: '100px' }}
    >
      {/* MAIN TWO-COLUMN LAYOUT */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* ---- LEFT COLUMN ---- */}
          <div className="space-y-6 order-2 lg:order-1">
            
            {/* Hi there line */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-hand text-2xl font-bold"
              style={{ color: '#6FE8E0', WebkitTextStroke: `1px ${ink}` }}
            >
              Hi there! 👋
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-poppins font-black leading-tight"
              style={{
                fontSize: 'clamp(2.6rem, 6vw, 4.5rem)',
                color: ink,
                lineHeight: 1.05,
              }}
            >
              I'm Bharath<br />
              <span
                style={{
                  background: '#FFD84D',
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
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-poppins text-base md:text-lg leading-relaxed max-w-lg"
              style={{ color: isDark ? '#CCCCCC' : '#444444' }}
            >
              Based in Nellore, India, I'm a Computer Science (AI & ML) undergrad and full-stack developer. I love working with data pipelines, machine learning models, and building clean, practical web apps.
            </motion.p>

            {/* Availability & Relocation Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 font-poppins font-bold text-xs sm:text-sm"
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
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex items-center gap-4 flex-wrap"
            >
              {/* Primary CTA */}
              <button
                onClick={onContactClick}
                className="flex items-center gap-2 px-6 py-3 font-poppins font-bold text-sm btn-press"
                style={{
                  background: '#6FE8E0',
                  border: `3px solid ${ink}`,
                  borderRadius: '10px',
                  boxShadow: `6px 6px 0px ${shadowColor}`,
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
                  className="flex items-center gap-2 px-5 py-3 font-poppins font-bold text-sm btn-press"
                  style={{
                    background: isDark ? '#222222' : '#FFFFFF',
                    border: `3px solid ${ink}`,
                    borderRadius: '10px',
                    boxShadow: `6px 6px 0px ${shadowColor}`,
                    color: ink,
                  }}
                >
                  <ExternalLink className="w-4 h-4" />
                  My Projects
                </a>
                {/* Handwritten annotation */}
                <div className="hidden sm:flex items-center gap-1 ml-2">
                  <CurlyArrow />
                  <span
                    className="font-hand text-base font-bold"
                    style={{ color: isDark ? '#FFD84D' : '#111111', transform: 'rotate(-5deg)', display: 'inline-block' }}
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
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-wrap gap-2 pt-2"
            >
              {heroSkillPills.map((pill, i) => (
                <motion.div
                  key={pill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.65 + i * 0.05 }}
                  className="skill-pill font-poppins"
                  style={{
                    background: isDark ? '#222222' : '#FFFFFF',
                    border: `2px solid ${ink}`,
                    borderRadius: '8px',
                    boxShadow: `3px 3px 0px ${shadowColor}`,
                    color: ink,
                  }}
                >
                  <span style={{ color: '#6FE8E0' }}>{pill.icon}</span>
                  {pill.name}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ---- RIGHT COLUMN: Avatar Card ---- */}
          <motion.div
            className="relative flex justify-center items-center order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Floating deco stickers */}
            {/* Top-left: Code badge */}
            <motion.div
              className="absolute -top-4 -left-4 z-20 w-12 h-12 flex items-center justify-center font-poppins font-black text-xs"
              style={{
                background: '#6FE8E0',
                border: `3px solid ${ink}`,
                borderRadius: '8px',
                boxShadow: `4px 4px 0px ${shadowColor}`,
                transform: 'rotate(-12deg)',
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span style={{ fontSize: '1rem', color: '#111111' }}>&lt;/&gt;</span>
            </motion.div>

            {/* Bottom-left: Save/Database icon */}
            <motion.div
              className="absolute -bottom-4 -left-2 z-20 w-12 h-12 flex items-center justify-center"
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
              <Database className="w-5 h-5" style={{ color: '#111111' }} />
            </motion.div>

            {/* Bottom-right: Terminal icon */}
            <motion.div
              className="absolute -bottom-2 -right-4 z-20 w-12 h-12 flex items-center justify-center"
              style={{
                background: '#FFD84D',
                border: `3px solid ${ink}`,
                borderRadius: '8px',
                boxShadow: `4px 4px 0px ${shadowColor}`,
                transform: 'rotate(-8deg)',
              }}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <Terminal className="w-5 h-5" style={{ color: '#111111' }} />
            </motion.div>

            {/* Main Avatar Sticker Card */}
            <div
              className="relative w-72 h-80 sm:w-80 sm:h-[22rem]"
              style={{
                transform: 'rotate(-3deg)',
                background: '#6FE8E0',
                border: `4px solid ${ink}`,
                borderRadius: '12px',
                boxShadow: `8px 8px 0px ${shadowColor}`,
                overflow: 'hidden',
              }}
            >
              {/* Peeled corner */}
              <PeeledCorner />
              <img
                src="/avatar.jpg"
                alt="Bharath Kalyan illustrated avatar"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Below card badge */}
            <motion.div
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 px-5 py-2 font-poppins font-bold text-xs whitespace-nowrap"
              style={{
                background: '#A8F5A2',
                border: `2px solid ${ink}`,
                borderRadius: '8px',
                boxShadow: `4px 4px 0px ${shadowColor}`,
                color: '#111111',
                transform: 'translateX(-50%) rotate(1deg)',
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              🤖 AI & Full-Stack Developer
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="max-w-7xl mx-auto px-5 md:px-10 w-full mt-20"
      >
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {PORTFOLIO_DATA.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 + i * 0.1 }}
              className="p-4 text-center"
              style={{
                background: i % 2 === 0 ? '#FFD84D' : '#6FE8E0',
                border: `3px solid ${ink}`,
                borderRadius: '10px',
                boxShadow: `5px 5px 0px ${shadowColor}`,
              }}
            >
              <p className="font-poppins font-black text-3xl" style={{ color: '#111111' }}>
                {stat.value}{stat.suffix}
              </p>
              <p className="font-poppins font-semibold text-xs mt-1" style={{ color: '#111111' }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Torn paper SVG at bottom */}
      <div className="torn-paper-bottom">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,20 L40,35 L80,18 L130,40 L180,22 L230,38 L280,16 L340,42 L390,20 L440,36 L490,15 L540,38 L590,22 L640,40 L690,18 L740,35 L790,20 L850,38 L900,15 L950,40 L1000,22 L1060,36 L1110,18 L1160,40 L1210,20 L1270,38 L1320,16 L1380,35 L1440,22 L1440,60 L0,60 Z"
            fill="#E5E5E5"
          />
        </svg>
      </div>
    </section>
  );
};
