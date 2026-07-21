import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolioData';
import { ProjectWidget } from './ProjectWidgets';
import { LiveProjectButton } from './Buttons';
import { Layers, Sparkles } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  return (
    <section id="projects" ref={containerRef} className="relative py-24 bg-[#0A0E12] rounded-t-[48px] -mt-12 z-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glow-text font-black uppercase tracking-tight text-[10vw] sm:text-[8vw] md:text-[6rem] font-space"
        >
          Projects
        </motion.h2>
        <p className="text-gray-400 font-mono text-xs uppercase tracking-widest mt-2">
          Featured Engineering & Data Artifacts
        </p>
      </div>

      {/* Sticky Stacking Cards Container */}
      <div className="max-w-5xl mx-auto space-y-12">
        {PORTFOLIO_DATA.projects.map((project, index) => {
          return (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              total={PORTFOLIO_DATA.projects.length}
              progress={scrollYProgress}
            />
          );
        })}
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  progress: any;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, total, progress }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const topOffset = index * 28;

  return (
    <div
      ref={cardRef}
      className="sticky top-24 md:top-28"
      style={{ top: `${topOffset + 90}px` }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="glass-panel rounded-[36px] sm:rounded-[44px] p-6 sm:p-10 border border-[#7DF9FF]/25 shadow-2xl bg-[#0D1218]/95 backdrop-blur-2xl space-y-6"
      >
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <span className="font-mono text-4xl sm:text-5xl font-black text-[#7DF9FF]/40 tracking-tighter">
              {project.index}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#7DF9FF]/10 text-[#7DF9FF] border border-[#7DF9FF]/30">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-gray-400">· Shipped</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-space mt-1">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {project.demoUrl ? (
              <LiveProjectButton href={project.demoUrl}>
                Live Project
              </LiveProjectButton>
            ) : (
              <LiveProjectButton>
                View Spec
              </LiveProjectButton>
            )}
          </div>
        </div>

        {/* Middle Content Row: Stack Tags + Description */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-4">
            <p className="text-[#B8C4D9] text-sm sm:text-base font-light leading-relaxed">
              {project.description}
            </p>

            <ul className="space-y-2 pt-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-2 text-xs text-gray-300 font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-[#7DF9FF] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs text-[#7DF9FF] bg-white/5 border border-[#7DF9FF]/20 px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Live Interactive Widget Mockup */}
          <div className="md:col-span-6">
            <ProjectWidget type={project.type} />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
