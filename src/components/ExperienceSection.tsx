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

export const ExperienceSection: React.FC = () => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const bg = isDark ? '#111111' : '#FFFFFF';
  const sectionBg = isDark ? '#111111' : '#FFFFFF';

  return (
    <section
      id="experience"
      className="relative py-24 px-5 md:px-10"
      style={{ backgroundColor: sectionBg }}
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
          Engineering ·{' '}
          <span
            style={{
              background: '#FFD84D',
              padding: '2px 10px',
              border: `3px solid ${ink}`,
              borderRadius: '8px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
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
            className="absolute left-5 top-0 bottom-0 w-[3px]"
            style={{ background: isDark ? '#444444' : '#E5E5E5' }}
          />

          <div className="space-y-8">
            {PORTFOLIO_DATA.experiences.map((exp, index) => {
              const catColor = categoryColors[exp.category] || '#6FE8E0';
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -30, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="relative pl-16"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-2.5 top-6 w-5 h-5 -translate-x-1/2"
                    style={{
                      background: catColor,
                      border: `3px solid ${ink}`,
                      borderRadius: '50%',
                      boxShadow: `2px 2px 0px ${shadowColor}`,
                    }}
                  />

                  {/* Card */}
                  <div
                    className="p-6"
                    style={{
                      background: bg,
                      border: `3px solid ${ink}`,
                      borderRadius: '12px',
                      boxShadow: `6px 6px 0px ${shadowColor}`,
                    }}
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        {/* Category badge */}
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 font-poppins font-bold text-xs mb-2"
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
                        <h3
                          className="font-poppins font-black text-xl"
                          style={{ color: ink }}
                        >
                          {exp.role}
                        </h3>
                        <p
                          className="font-poppins font-bold text-sm mt-0.5"
                          style={{ color: '#6FE8E0', WebkitTextStroke: isDark ? '0px' : '0.2px #111111' }}
                        >
                          {exp.company}
                        </p>
                      </div>

                      <div
                        className="flex items-center gap-2 px-3 py-1.5 font-poppins font-semibold text-xs w-fit"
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
                    <ul className="space-y-2">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 font-poppins text-sm leading-relaxed"
                          style={{ color: isDark ? '#CCCCCC' : '#444444' }}
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: catColor }}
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

        {/* Certifications */}
        {PORTFOLIO_DATA.certifications.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="mt-16"
          >
            <h3
              className="font-poppins font-black text-2xl mb-6 flex items-center gap-3"
              style={{ color: ink }}
            >
              <span
                className="w-9 h-9 flex items-center justify-center"
                style={{
                  background: '#FFB3D1',
                  border: `2px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `3px 3px 0px ${shadowColor}`,
                  color: '#111111',
                }}
              >
                <Award className="w-5 h-5" />
              </span>
              Certifications
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PORTFOLIO_DATA.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-5 flex items-start justify-between gap-4"
                  style={{
                    background: bg,
                    border: `3px solid ${ink}`,
                    borderRadius: '12px',
                    boxShadow: `5px 5px 0px ${shadowColor}`,
                  }}
                >
                  <div>
                    <p
                      className="font-poppins font-black text-base"
                      style={{ color: ink }}
                    >
                      {cert.title}
                    </p>
                    <p
                      className="font-poppins font-semibold text-xs mt-1"
                      style={{ color: isDark ? '#CCCCCC' : '#555555' }}
                    >
                      {cert.issuer}
                    </p>
                  </div>
                  {cert.date && (
                    <span
                      className="shrink-0 px-2.5 py-1 font-poppins font-bold text-xs"
                      style={{
                        background: '#FFB3D1',
                        border: `2px solid ${ink}`,
                        borderRadius: '6px',
                        boxShadow: `2px 2px 0px ${shadowColor}`,
                        color: '#111111',
                      }}
                    >
                      {cert.date}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
