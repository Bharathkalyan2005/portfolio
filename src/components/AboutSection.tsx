import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { MapPin, GraduationCap, Briefcase } from 'lucide-react';

interface AboutSectionProps {
  onContactClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const bg = isDark ? '#111111' : '#FFFFFF';
  const accentText = isDark ? '#6FE8E0' : '#0F766E';

  return (
    <section
      id="about"
      className="relative py-14 md:py-16 px-4 sm:px-6 md:px-10 overflow-hidden"
      style={{ backgroundColor: isDark ? '#1A1A1A' : '#F7F7F7' }}
    >
      {/* Background dots */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(circle, #CCCCCC 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: isDark ? 0.15 : 0.5,
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section tag */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-tag mb-6 w-fit"
          style={{ border: `2px solid ${ink}`, color: '#111111' }}
        >
          👤 About Me
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">
          {/* Left: Heading */}
          <div className="lg:col-span-2">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-poppins font-black leading-tight"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                color: ink,
              }}
            >
              Who am
              <br />
              <span
                style={{
                  background: '#6FE8E0',
                  color: '#111111',
                  padding: '2px 8px',
                  border: `3px solid ${ink}`,
                  borderRadius: '8px',
                  display: 'inline-block',
                  boxShadow: `4px 4px 0px ${shadowColor}`,
                }}
              >
                I?
              </span>
            </motion.h2>

            {/* Info chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="space-y-3 mt-6"
            >
              {[
                { icon: <MapPin className="w-4 h-4 shrink-0" />, text: PORTFOLIO_DATA.location, color: '#FFD84D' },
                { icon: <GraduationCap className="w-4 h-4 shrink-0" />, text: PORTFOLIO_DATA.degree, color: '#6FE8E0' },
                { icon: <Briefcase className="w-4 h-4 shrink-0" />, text: PORTFOLIO_DATA.availability, color: '#A8F5A2' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-2.5 font-poppins font-semibold text-sm"
                  style={{
                    background: item.color,
                    border: `2px solid ${ink}`,
                    borderRadius: '8px',
                    boxShadow: `3px 3px 0px ${shadowColor}`,
                    color: '#111111',
                  }}
                >
                  {item.icon}
                  <span>{item.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Bio + Button */}
          <div className="lg:col-span-3 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-5 sm:p-7"
              style={{
                background: bg,
                border: `3px solid ${ink}`,
                borderRadius: '12px',
                boxShadow: `6px 6px 0px ${shadowColor}`,
              }}
            >
              <p
                className="font-hand text-xl font-bold mb-3"
                style={{ color: accentText }}
              >
                "I turn messy data into shipped products ✨"
              </p>
              <p
                className="font-poppins text-sm sm:text-base leading-relaxed"
                style={{ color: isDark ? '#E0E0E0' : '#333333' }}
              >
                {PORTFOLIO_DATA.bio}
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {PORTFOLIO_DATA.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="p-3.5 text-center"
                  style={{
                    background: i % 2 === 0 ? '#FFD84D' : '#6FE8E0',
                    border: `3px solid ${ink}`,
                    borderRadius: '10px',
                    boxShadow: `4px 4px 0px ${shadowColor}`,
                  }}
                >
                  <p className="font-poppins font-black text-2xl" style={{ color: '#111111' }}>
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="font-poppins font-semibold text-xs mt-1" style={{ color: '#111111' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              onClick={onContactClick}
              className="flex items-center gap-2 px-6 py-3 font-poppins font-bold text-sm btn-press"
              style={{
                background: '#FFD84D',
                border: `3px solid ${ink}`,
                borderRadius: '10px',
                boxShadow: `6px 6px 0px ${shadowColor}`,
                color: '#111111',
              }}
            >
              Let's Build Something Together →
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
