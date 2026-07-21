import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './Buttons';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MapPin, GraduationCap, Briefcase, Code, Circle, Hexagon, Square } from 'lucide-react';

interface AboutSectionProps {
  onContactClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  return (
    <section id="about" className="relative min-h-screen flex flex-col justify-center items-center px-5 sm:px-8 md:px-10 py-24 overflow-hidden bg-[#0A0E12]">
      {/* Corner Satellite Floating Glass Shapes */}
      {/* Top Left: Rounded Square */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="absolute top-16 left-8 md:left-16 glass-panel p-4 border border-[#7DF9FF]/30 hidden sm:block animate-float pointer-events-none"
      >
        <Square className="w-8 h-8 text-[#7DF9FF]/60 stroke-[1.5]" />
      </motion.div>

      {/* Top Right: Dotted Circle */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="absolute top-20 right-8 md:right-16 glass-panel p-4 border border-[#4C7CF0]/30 hidden sm:block animate-float pointer-events-none"
        style={{ animationDelay: '1.5s' }}
      >
        <Circle className="w-8 h-8 text-[#4C7CF0]/60 stroke-[1.5] stroke-dasharray-2" />
      </motion.div>

      {/* Bottom Left: Hexagon */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="absolute bottom-16 left-8 md:left-16 glass-panel p-4 border border-[#7DF9FF]/30 hidden sm:block animate-float pointer-events-none"
        style={{ animationDelay: '2.5s' }}
      >
        <Hexagon className="w-8 h-8 text-[#7DF9FF]/60 stroke-[1.5]" />
      </motion.div>

      {/* Bottom Right: Code Glyph */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="absolute bottom-20 right-8 md:right-16 glass-panel p-4 border border-[#4C7CF0]/30 hidden sm:block animate-float pointer-events-none"
        style={{ animationDelay: '3.2s' }}
      >
        <Code className="w-8 h-8 text-[#7DF9FF]/60" />
      </motion.div>

      {/* Section Content */}
      <div className="max-w-4xl mx-auto text-center space-y-12 z-10">
        {/* Glow Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glow-text font-black uppercase tracking-tight text-[12vw] sm:text-[10vw] md:text-[8rem] font-space leading-none"
        >
          About
        </motion.h2>

        {/* Character Reveal Paragraph */}
        <div className="max-w-2xl mx-auto">
          <AnimatedText
            text={PORTFOLIO_DATA.bio}
            className="text-lg sm:text-xl md:text-2xl font-light text-[#B8C4D9] leading-relaxed"
          />
        </div>

        {/* Inline Stat Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 font-mono text-xs sm:text-sm text-gray-300 glass-panel p-4 border border-[#7DF9FF]/20 rounded-full max-w-xl mx-auto"
        >
          <span className="flex items-center gap-2 text-[#7DF9FF]">
            <MapPin className="w-4 h-4 text-[#7DF9FF]" />
            {PORTFOLIO_DATA.location}
          </span>
          <span className="hidden sm:inline text-gray-600">|</span>
          <span className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#4C7CF0]" />
            {PORTFOLIO_DATA.degree}
          </span>
          <span className="hidden sm:inline text-gray-600">|</span>
          <span className="flex items-center gap-2 text-emerald-400">
            <Briefcase className="w-4 h-4 text-emerald-400" />
            Open to Full-Stack & AI Roles
          </span>
        </motion.div>

        {/* Contact Trigger Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-6"
        >
          <ContactButton onClick={onContactClick}>
            Get in Touch
          </ContactButton>
        </motion.div>
      </div>
    </section>
  );
};
