import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolioData';
import { ProjectWidget } from './ProjectWidgets';
import { useTheme } from '../context/ThemeContext';
import { ExternalLink, Github, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

const projectAccentColors = ['#FFD84D', '#6FE8E0', '#A8F5A2', '#FFB3D1'];

export const ProjectsSection: React.FC = () => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const sectionBg = isDark ? '#1A1A1A' : '#F7F7F7';

  return (
    <section
      id="projects"
      className="relative py-14 md:py-16 px-4 sm:px-6 md:px-10 overflow-hidden"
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
          🚀 Projects
        </motion.div>

        {/* Heading 1: Featured Projects */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-poppins font-black mb-8"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            color: ink,
            lineHeight: 1.15,
          }}
        >
          Featured{' '}
          <span
            style={{
              background: '#6FE8E0',
              color: '#111111',
              padding: '2px 10px',
              border: `3px solid ${ink}`,
              borderRadius: '8px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
              display: 'inline-block',
            }}
          >
            Projects
          </span>
        </motion.h2>

        <div className="space-y-7">
          {PORTFOLIO_DATA.featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              displayNumber={String(index + 1).padStart(2, '0')}
              accentColor={projectAccentColors[index % projectAccentColors.length]}
            />
          ))}
        </div>

        {/* Heading 2: Client Projects */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-poppins font-black mt-14 mb-8"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            color: ink,
            lineHeight: 1.15,
          }}
        >
          Client{' '}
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
            Projects
          </span>
        </motion.h2>

        <div className="space-y-7">
          {PORTFOLIO_DATA.clientProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              displayNumber={String(index + 1).padStart(2, '0')}
              accentColor={projectAccentColors[index % projectAccentColors.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  displayNumber: string;
  accentColor: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  displayNumber,
  accentColor,
}) => {
  const { isDark } = useTheme();
  const [showMobileDetails, setShowMobileDetails] = useState(false);

  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const bg = isDark ? '#111111' : '#FFFFFF';
  const hasLinks = Boolean(project.demoUrl || project.links?.length || project.githubUrl);

  const renderVisual = () => {
    if (project.screenshot) {
      return (
        <div
          className="overflow-hidden"
          style={{
            border: `3px solid ${ink}`,
            borderRadius: '10px',
            boxShadow: `4px 4px 0px ${shadowColor}`,
            background: isDark ? '#1A1A1A' : '#F9F9F9',
          }}
        >
          <img
            src={project.screenshot}
            alt={`${project.title} project screenshot`}
            className="w-full h-auto object-cover block"
          />
        </div>
      );
    }
    return <ProjectWidget type={project.type} isDark={isDark} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      className="p-4 sm:p-6"
      style={{
        background: bg,
        border: `3px solid ${ink}`,
        borderRadius: '12px',
        boxShadow: `7px 7px 0px ${shadowColor}`,
      }}
    >
      {/* Top header row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3.5 min-w-0">
          {/* Number badge */}
          <span
            className="font-poppins font-black text-2xl sm:text-3xl w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center shrink-0"
            style={{
              background: accentColor,
              border: `3px solid ${ink}`,
              borderRadius: '10px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
              color: '#111111',
            }}
          >
            {displayNumber}
          </span>
          <div className="min-w-0">
            <span
              className="inline-flex items-center gap-1 px-2.5 py-0.5 font-poppins font-bold text-xs mb-1"
              style={{
                background: accentColor,
                border: `2px solid ${ink}`,
                borderRadius: '6px',
                boxShadow: `2px 2px 0px ${shadowColor}`,
                color: '#111111',
              }}
            >
              {project.group === 'Client' ? '👔 Client' : '⚡ Featured'}
            </span>
            <h3 className="font-poppins font-black text-lg sm:text-xl leading-snug" style={{ color: ink }}>
              {project.title}
            </h3>
            {project.subtitle && (
              <p
                className="font-poppins font-semibold text-xs mt-0.5"
                style={{ color: isDark ? '#D4D4D4' : '#444444' }}
              >
                {project.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Action buttons — only rendered when links exist */}
        {hasLinks && (
          <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-2 font-poppins font-bold text-xs btn-press"
                style={{
                  background: accentColor,
                  border: `2px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `3px 3px 0px ${shadowColor}`,
                  color: '#111111',
                }}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live
              </a>
            )}
            {project.links?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-2 font-poppins font-bold text-xs btn-press"
                style={{
                  background: isDark ? '#222222' : '#FFFFFF',
                  border: `2px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `3px 3px 0px ${shadowColor}`,
                  color: ink,
                }}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {link.label}
              </a>
            ))}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-2 font-poppins font-bold text-xs btn-press"
                style={{
                  background: isDark ? '#222222' : '#FFFFFF',
                  border: `2px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `3px 3px 0px ${shadowColor}`,
                  color: ink,
                }}
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
            )}
          </div>
        )}
      </div>

      {/* Middle content row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left: bold one-line result, description, what I did, highlights, stack */}
        <div className="space-y-3">
          {/* Bold one-line result first */}
          <p
            className="font-poppins font-black text-xs sm:text-sm px-3 py-2"
            style={{
              background: accentColor,
              border: `2px solid ${ink}`,
              borderRadius: '8px',
              color: '#111111',
            }}
          >
            {project.result}
          </p>

          <p
            className="font-poppins text-sm leading-relaxed"
            style={{ color: isDark ? '#E0E0E0' : '#333333' }}
          >
            {project.description}
          </p>

          {/* Short "What I did" line */}
          <p
            className="font-poppins text-xs leading-relaxed"
            style={{ color: isDark ? '#D4D4D4' : '#333333' }}
          >
            <span className="font-bold" style={{ color: ink }}>
              What I did:{' '}
            </span>
            {project.whatIDid}
          </p>

          {project.highlights.length > 0 && (
            <ul className="space-y-1.5">
              {project.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 font-poppins text-xs font-semibold"
                  style={{ color: isDark ? '#E0E0E0' : '#222222' }}
                >
                  <Sparkles
                    className="w-3.5 h-3.5 shrink-0 mt-0.5"
                    style={{ color: isDark ? accentColor : '#111111' }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-poppins font-bold text-xs px-2.5 py-1"
                style={{
                  background: isDark ? '#222222' : '#F5F5F5',
                  border: `2px solid ${ink}`,
                  borderRadius: '6px',
                  boxShadow: `2px 2px 0px ${shadowColor}`,
                  color: ink,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Desktop always-visible widget/screenshot; Mobile collapsed behind "See details" toggle */}
        <div>
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setShowMobileDetails((prev) => !prev)}
              aria-expanded={showMobileDetails}
              className="w-full flex items-center justify-between px-3.5 py-2 font-poppins font-bold text-xs btn-press"
              style={{
                background: isDark ? '#222222' : '#F5F5F5',
                border: `2px solid ${ink}`,
                borderRadius: '8px',
                boxShadow: `3px 3px 0px ${shadowColor}`,
                color: ink,
              }}
            >
              <span>{showMobileDetails ? 'Hide details' : 'See details'}</span>
              {showMobileDetails ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            {showMobileDetails && <div className="mt-3">{renderVisual()}</div>}
          </div>

          <div className="hidden md:block">{renderVisual()}</div>
        </div>
      </div>
    </motion.div>
  );
};
