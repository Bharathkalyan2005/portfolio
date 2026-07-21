import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { Code, Brain, BarChart2, Globe, Database, Wrench } from 'lucide-react';

const categoryColors: Record<string, string> = {
  Programming: '#FFD84D',
  'AI & ML': '#A8F5A2',
  'Data Analytics': '#6FE8E0',
  'Web Development': '#FFB3D1',
  Databases: '#FFD84D',
  'Tools & Workflow': '#6FE8E0',
};

export const SkillsSection: React.FC = () => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const bg = isDark ? '#111111' : '#FFFFFF';
  const sectionBg = isDark ? '#111111' : '#FFFFFF';

  const getCategoryIcon = (iconName: string) => {
    const props = { className: 'w-5 h-5', style: { color: '#111111' } };
    switch (iconName) {
      case 'Code': return <Code {...props} />;
      case 'Brain': return <Brain {...props} />;
      case 'BarChart2': return <BarChart2 {...props} />;
      case 'Globe': return <Globe {...props} />;
      case 'Database': return <Database {...props} />;
      case 'Wrench': return <Wrench {...props} />;
      default: return <Code {...props} />;
    }
  };

  return (
    <section
      id="skills"
      className="relative py-24 px-5 md:px-10"
      style={{ backgroundColor: isDark ? '#1A1A1A' : '#F7F7F7' }}
    >
      {/* Dot background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #CCCCCC 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: isDark ? 0.12 : 0.4,
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section tag */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-tag mb-4 w-fit"
          style={{ border: `2px solid ${ink}`, color: '#111111' }}
        >
          🛠️ Technical Toolkit
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-poppins font-black mb-16"
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            color: ink,
            lineHeight: 1.1,
          }}
        >
          Skills &{' '}
          <span
            style={{
              background: '#FFD84D',
              padding: '2px 10px',
              border: `3px solid ${ink}`,
              borderRadius: '8px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
            }}
          >
            Technologies
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.skills.map((sc, index) => {
            const catColor = categoryColors[sc.category] || '#6FE8E0';
            return (
              <motion.div
                key={sc.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="p-5 group"
                style={{
                  background: bg,
                  border: `3px solid ${ink}`,
                  borderRadius: '12px',
                  boxShadow: `6px 6px 0px ${shadowColor}`,
                  transition: 'transform 150ms ease-out, box-shadow 150ms ease-out',
                }}
                whileHover={{
                  y: -3,
                  x: -3,
                  transition: { duration: 0.15 },
                }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center"
                    style={{
                      background: catColor,
                      border: `2px solid ${ink}`,
                      borderRadius: '8px',
                      boxShadow: `2px 2px 0px ${shadowColor}`,
                    }}
                  >
                    {getCategoryIcon(sc.iconName)}
                  </div>
                  <h3
                    className="font-poppins font-black text-base"
                    style={{ color: ink }}
                  >
                    {sc.category}
                  </h3>
                </div>

                {/* Skills pills */}
                <div className="flex flex-wrap gap-2">
                  {sc.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-poppins font-semibold text-xs px-2.5 py-1"
                      style={{
                        background: isDark ? '#222222' : '#F5F5F5',
                        border: `2px solid ${ink}`,
                        borderRadius: '6px',
                        boxShadow: `2px 2px 0px ${shadowColor}`,
                        color: ink,
                        transition: 'background 0.15s ease',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
