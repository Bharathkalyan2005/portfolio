import React, { useState, useEffect } from 'react';
import { Search, X, Zap, Cpu, Award, Folder, Mail } from 'lucide-react';
import { SectionId } from '../../types/portfolio';
import { SECTIONS, PROJECTS } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: SectionId) => void;
  onOpenResume: () => void;
  onOpenContactForm: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenResume,
  onOpenContactForm,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : soundEngine.playParticleBurst();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredSections = SECTIONS.filter(
    (s) =>
      s.clusterTitle.toLowerCase().includes(query.toLowerCase()) ||
      s.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      s.label.toLowerCase().includes(query.toLowerCase())
  );

  const filteredProjects = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-24 px-4">
      <div className="w-full max-w-xl bg-slate-900/90 border border-cyan-500/40 rounded-2xl shadow-[0_0_50px_rgba(56,189,248,0.25)] overflow-hidden">
        {/* Search Input Header */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-cyan-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search neural clusters..."
            autoFocus
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 outline-none text-sm font-sans"
          />
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-4">
          {/* Quick Actions */}
          <div>
            <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest px-3 py-1">
              Quick Actions
            </div>
            <div className="space-y-1">
              <button
                onClick={() => {
                  soundEngine.playParticleBurst();
                  onOpenResume();
                  onClose();
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-200 hover:bg-cyan-500/20 hover:text-cyan-300 flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-cyan-400" /> View / Download Resume
                </span>
                <span className="text-[10px] font-mono text-slate-500">Action</span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playParticleBurst();
                  onOpenContactForm();
                  onClose();
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-200 hover:bg-cyan-500/20 hover:text-cyan-300 flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-cyan-400" /> Transmit Message to Kalyan
                </span>
                <span className="text-[10px] font-mono text-slate-500">Contact</span>
              </button>
            </div>
          </div>

          {/* Neural Clusters */}
          <div>
            <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest px-3 py-1">
              Neural Clusters
            </div>
            <div className="space-y-1">
              {filteredSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => {
                    soundEngine.playWarpWhoosh();
                    onNavigate(section.id);
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-xs text-slate-200 hover:bg-cyan-500/20 hover:text-cyan-300 flex items-center justify-between group"
                >
                  <span className="flex items-center gap-2.5">
                    <Zap className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="font-semibold">{section.clusterTitle}</div>
                      <div className="text-[11px] text-slate-400">{section.subtitle}</div>
                    </div>
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 group-hover:text-cyan-400">
                    Jump ➔
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest px-3 py-1">
                Matching Projects
              </div>
              <div className="space-y-1">
                {filteredProjects.map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => {
                      soundEngine.playWarpWhoosh();
                      onNavigate('gallery');
                      onClose();
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-200 hover:bg-amber-500/20 hover:text-amber-300 flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Folder className="w-4 h-4 text-amber-400" />
                      <span>{proj.title}</span>
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {proj.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-3 border-t border-slate-800 text-center text-[11px] text-slate-500 font-mono">
          Press <kbd className="bg-slate-800 px-1.5 py-0.5 rounded text-cyan-400">ESC</kbd> to exit
        </div>
      </div>
    </div>
  );
};
