import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolioData';
import { ProjectWidget } from './ProjectWidgets';
import { useTheme } from '../context/ThemeContext';
import { ExternalLink, Github, Sparkles } from 'lucide-react';

const projectAccentColors = ['#FFD84D', '#6FE8E0', '#A8F5A2', '#FFB3D1'];

export const ProjectsSection: React.FC = () => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const sectionBg = isDark ? '#1A1A1A' : '#F7F7F7';

  return (
    <section
      id="projects"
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
          🚀 Projects
        </motion.div>

        {/* Heading 1: Featured Projects */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-poppins font-black mb-12"
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            color: ink,
            lineHeight: 1.1,
          }}
        >
          Featured{' '}
          <span
            style={{
              background: '#6FE8E0',
              padding: '2px 10px',
              border: `3px solid ${ink}`,
              borderRadius: '8px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
            }}
          >
            Projects
          </span>
        </motion.h2>

        <div className="space-y-10">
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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-poppins font-black mt-24 mb-12"
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            color: ink,
            lineHeight: 1.1,
          }}
        >
          Client{' '}
          <span
            style={{
              background: '#FFD84D',
              padding: '2px 10px',
              border: `3px solid ${ink}`,
              borderRadius: '8px',
              boxShadow: `4px 4px 0px ${shadowColor}`,
            }}
          >
            Projects
          </span>
        </motion.h2>

        <div className="space-y-10">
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
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const bg = isDark ? '#111111' : '#FFFFFF';
  const hasLinks = Boolean(project.links?.length || project.githubUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="p-6 sm:p-8"
      style={{
        background: bg,
        border: `3px solid ${ink}`,
        borderRadius: '12px',
        boxShadow: `8px 8px 0px ${shadowColor}`,
      }}
    >
      {/* Top header row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          {/* Number badge */}
          <span
            className="font-poppins font-black text-3xl w-14 h-14 flex items-center justify-center shrink-0"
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
          <div>
            {/* Category badge */}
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
            <h3
              className="font-poppins font-black text-xl"
              style={{ color: ink }}
            >
              {project.title}
            </h3>
            {project.subtitle && (
              <p
                className="font-poppins font-semibold text-xs mt-0.5"
                style={{ color: isDark ? '#AAAAAA' : '#666666' }}
              >
                {project.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Action buttons — rendered only when links exist */}
        {hasLinks && (
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            {project.links?.map((link, linkIdx) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 font-poppins font-bold text-xs btn-press"
                style={{
                  background: linkIdx === 0 ? accentColor : (isDark ? '#222222' : '#FFFFFF'),
                  border: `2px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `4px 4px 0px ${shadowColor}`,
                  color: linkIdx === 0 ? '#111111' : ink,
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
                className="flex items-center gap-2 px-4 py-2 font-poppins font-bold text-xs btn-press"
                style={{
                  background: isDark ? '#222222' : '#FFFFFF',
                  border: `2px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `4px 4px 0px ${shadowColor}`,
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: description, highlights, stack */}
        <div className="space-y-4">
          <p
            className="font-poppins text-sm leading-relaxed"
            style={{ color: isDark ? '#CCCCCC' : '#444444' }}
          >
            {project.description}
          </p>

          <ul className="space-y-2">
            {project.highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-start gap-2 font-poppins text-xs font-semibold"
                style={{ color: isDark ? '#CCCCCC' : '#333333' }}
              >
                <Sparkles
                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                  style={{ color: accentColor === '#FFD84D' ? '#E8A200' : accentColor }}
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>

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

        {/* Right: widget */}
        <div>
          <ProjectWidget type={project.type} isDark={isDark} />
        </div>
      </div>
    </motion.div>
  );
};
