import React from 'react';
import { X, ExternalLink, Github, Sparkles, CheckCircle } from 'lucide-react';
import { ProjectItem } from '../../types/portfolio';
import { soundEngine } from '../../audio/soundEngine';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-lg flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-slate-900/90 border border-cyan-500/40 rounded-3xl p-6 md:p-8 shadow-[0_0_60px_rgba(56,189,248,0.3)] space-y-6 max-h-[90vh] overflow-y-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category & Title */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            {project.category} Cluster
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-slate-100">
            {project.title}
          </h2>
        </div>

        {/* Full Long Description */}
        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
          {project.longDescription}
        </p>

        {/* Key Benchmark / Metrics */}
        {project.metrics && (
          <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div className="text-xs md:text-sm text-cyan-200 font-medium">
              <span className="font-semibold text-cyan-400">Impact Metric:</span> {project.metrics}
            </div>
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">
            Tech Stack Integration
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-xl text-xs font-mono bg-slate-800 text-slate-200 border border-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playParticleBurst()}
              className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-xs md:text-sm flex items-center justify-center gap-2 border border-slate-700 transition-all"
            >
              <Github className="w-4 h-4" /> View GitHub Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEngine.playParticleBurst()}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-xs md:text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all"
            >
              <ExternalLink className="w-4 h-4" /> Launch Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
