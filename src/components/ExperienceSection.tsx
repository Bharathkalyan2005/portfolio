import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { Award, Calendar, CheckCircle2 } from 'lucide-react';

const categoryColors: Record<string, string> = {
  Dev: '#6FE8E0',
  Ops: '#FFD84D',
  AI: '#A8F5A2',
};

const certChipColors = ['#FFD84D', '#6FE8E0', '#A8F5A2', '#FFB3D1'];

export const ExperienceSection: React.FC = () => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const bg = isDark ? '#111111' : '#FFFFFF';
  const accentText = isDark ? '#6FE8E0' : '#0F766E';

  return (
    <section
      id="experience"
      className="relative py-14 md:py-16 px-4 sm:px-6 md:px-10 overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Section tag */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-tag mb-4 w-fit"
          style={{ border: `2px solid ${ink}`, color: '#111111' }}
        >
          💼 Work Experience
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-poppins font-black mb-10"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            color: ink,
            lineHeight: 1.15,
          }}
        >
          Engineering ·{' '}
          <span
            style={{
              background: '#FFD84D',
              color: '#111111',
              padding: '2px 10px',
              border: `3px solid ${ink}`,
              borderRadius: '8px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
              display: 'inline-block',
            }}
          >
            AI
          </span>{' '}
          · Operations
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-3 sm:left-5 top-0 bottom-0 w-[3px]"
            aria-hidden="true"
            style={{ background: isDark ? '#444444' : '#E5E5E5' }}
          />

          <div className="space-y-6">
            {PORTFOLIO_DATA.experiences.map((exp, index) => {
              const catColor = categoryColors[exp.category] || '#6FE8E0';
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -24, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="relative pl-9 sm:pl-16"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-1 sm:left-2.5 top-6 w-4 h-4 sm:w-5 sm:h-5 -translate-x-1/2"
                    aria-hidden="true"
                    style={{
                      background: catColor,
                      border: `3px solid ${ink}`,
                      borderRadius: '50%',
                      boxShadow: `2px 2px 0px ${shadowColor}`,
                    }}
                  />

                  {/* Card */}
                  <div
                    className="p-4 sm:p-6"
                    style={{
                      background: bg,
                      border: `3px solid ${ink}`,
                      borderRadius: '12px',
                      boxShadow: `6px 6px 0px ${shadowColor}`,
                    }}
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
                      <div>
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 font-poppins font-bold text-xs mb-1.5"
                          style={{
                            background: catColor,
                            border: `2px solid ${ink}`,
                            borderRadius: '6px',
                            boxShadow: `2px 2px 0px ${shadowColor}`,
                            color: '#111111',
                          }}
                        >
                          {exp.category}
                        </span>
                        <h3 className="font-poppins font-black text-lg sm:text-xl" style={{ color: ink }}>
                          {exp.role}
                        </h3>
                        <p className="font-poppins font-bold text-sm mt-0.5" style={{ color: accentText }}>
                          {exp.company}
                        </p>
                      </div>

                      <div
                        className="flex items-center gap-2 px-3 py-1.5 font-poppins font-semibold text-xs w-fit shrink-0"
                        style={{
                          background: '#FFD84D',
                          border: `2px solid ${ink}`,
                          borderRadius: '6px',
                          boxShadow: `2px 2px 0px ${shadowColor}`,
                          color: '#111111',
                        }}
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.dates}
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="space-y-1.5">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 font-poppins text-sm leading-relaxed"
                          style={{ color: isDark ? '#E0E0E0' : '#333333' }}
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: isDark ? catColor : '#111111' }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Certifications — compact wrapped row of small chips */}
        {PORTFOLIO_DATA.certifications.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="mt-10"
          >
            <h3
              className="font-poppins font-black text-xl mb-4 flex items-center gap-2.5"
              style={{ color: ink }}
            >
              <span
                className="w-8 h-8 flex items-center justify-center shrink-0"
                style={{
                  background: '#FFB3D1',
                  border: `2px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `2px 2px 0px ${shadowColor}`,
                  color: '#111111',
                }}
              >
                <Award className="w-4 h-4" />
              </span>
              Certifications
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {PORTFOLIO_DATA.certifications.map((cert, idx) => {
                const chipBg = certChipColors[idx % certChipColors.length];
                return (
                  <div
                    key={cert.id}
                    className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1.5 font-poppins text-xs max-w-full"
                    style={{
                      background: isDark ? '#1A1A1A' : '#FFFFFF',
                      border: `2px solid ${ink}`,
                      borderRadius: '8px',
                      boxShadow: `3px 3px 0px ${shadowColor}`,
                      color: ink,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: chipBg, border: `1px solid ${ink}` }}
                    />
                    <span className="font-bold">{cert.title}</span>
                    <span
                      className="px-1.5 py-0.5 font-bold text-[10px]"
                      style={{
                        background: chipBg,
                        border: `1.5px solid ${ink}`,
                        borderRadius: '4px',
                        color: '#111111',
                      }}
                    >
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
