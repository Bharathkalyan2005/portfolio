import React from 'react';
import { motion } from 'framer-motion';
import { ContactButton } from './Buttons';
import { CountUp } from './CountUp';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Sparkles, Terminal, Activity, ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between px-6 md:px-12 pt-8 pb-12 overflow-hidden bg-grid-pattern">
      {/* Background ambient radial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#7DF9FF]/10 to-[#4C7CF0]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto w-full my-auto py-8">
        {/* Subheading tag row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap items-center gap-3 mb-6"
        >
          {['Full-Stack Dev', 'AI/ML', 'Data Analytics'].map((tag, i) => (
            <div
              key={tag}
              className="glass-panel px-4 py-1.5 font-mono text-xs text-[#7DF9FF] uppercase tracking-widest flex items-center gap-2 border border-[#7DF9FF]/20 shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#7DF9FF] animate-pulse" />
              {tag}
            </div>
          ))}
        </motion.div>

        {/* Hero Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-bold uppercase tracking-tight leading-[0.95] text-[10vw] sm:text-[8vw] md:text-[6vw] lg:text-[5.5rem] font-space text-white mb-8"
        >
          Building things <br />
          <span className="glow-text">with data & code.</span>
        </motion.h1>

        {/* Mid Row: Description + Contact Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 max-w-5xl"
        >
          <p className="text-[#B8C4D9] font-light text-base sm:text-lg md:text-xl max-w-lg leading-relaxed">
            CSE (AI & ML) undergrad turning messy data and rough ideas into shipped products. Experienced across React.js, Python, SQL, and Power BI.
          </p>

          <div className="flex items-center gap-4">
            <ContactButton onClick={onContactClick}>
              Let's Talk
            </ContactButton>

            <a
              href="#about"
              className="p-3.5 rounded-full glass-panel border border-[#7DF9FF]/20 text-[#7DF9FF] hover:bg-[#7DF9FF]/10 transition"
              aria-label="Scroll down"
            >
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Live Stat Strip Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="max-w-7xl mx-auto w-full pt-6 border-t border-white/10"
      >
        <div className="glass-panel p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <div className="flex items-center gap-4 pt-3 sm:pt-0 sm:px-4">
            <div className="p-3 rounded-xl bg-[#7DF9FF]/10 text-[#7DF9FF] border border-[#7DF9FF]/20">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-white tracking-tight">
                <CountUp value={3} suffix="+" />
              </p>
              <p className="font-mono text-xs text-gray-400 uppercase tracking-wider">Internships</p>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-3 sm:pt-0 sm:px-4">
            <div className="p-3 rounded-xl bg-[#4C7CF0]/10 text-[#4C7CF0] border border-[#4C7CF0]/20">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-white tracking-tight">
                <CountUp value={4} suffix="" />
              </p>
              <p className="font-mono text-xs text-gray-400 uppercase tracking-wider">Projects Shipped</p>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-3 sm:pt-0 sm:px-4">
            <div className="p-3 rounded-xl bg-[#7DF9FF]/10 text-[#7DF9FF] border border-[#7DF9FF]/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-white tracking-tight">
                <CountUp value={70} suffix="%" />
              </p>
              <p className="font-mono text-xs text-gray-400 uppercase tracking-wider">CGPA · AI & ML</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
