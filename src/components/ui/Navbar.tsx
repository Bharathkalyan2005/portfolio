import React from 'react';
import { Volume2, VolumeX, Sun, Moon, Command, Sparkles } from 'lucide-react';
import { SectionId } from '../../types/portfolio';
import { SECTIONS } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  isMuted,
  onToggleMute,
  isDark,
  onToggleTheme,
  onOpenCommand,
  onOpenResume,
}) => {
  return (
    <>
      {/* Top Glassmorphic HUD Navigation */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-6xl px-4 py-2.5 rounded-2xl glass-panel flex items-center justify-between border border-cyan-500/20 shadow-2xl transition-all duration-300">
        {/* Brand / Logo */}
        <button
          onClick={() => {
            soundEngine.playWarpWhoosh();
            onNavigate('cortex');
          }}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
            <Sparkles className="w-4.5 h-4.5 animate-pulse" />
          </div>
          <div>
            <div className="font-heading text-sm font-bold tracking-wider text-slate-100 group-hover:text-cyan-400 transition-colors">
              BHARATH KALYAN
            </div>
            <div className="text-[10px] font-mono text-cyan-400/80 tracking-widest uppercase">
              NEURAL ARCHITECT
            </div>
          </div>
        </button>

        {/* Section Cluster Quick Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => {
                  soundEngine.playWarpWhoosh();
                  onNavigate(section.id);
                }}
                onMouseEnter={() => soundEngine.playSynapticPop()}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isActive ? 'bg-cyan-400 animate-ping' : 'bg-slate-600'
                  }`}
                />
                {section.label.split('. ')[1]}
              </button>
            );
          })}
        </nav>

        {/* Actions (Cmd+K, Sound, Theme, Resume) */}
        <div className="flex items-center gap-2">
          {/* Spotlight Trigger */}
          <button
            onClick={onOpenCommand}
            className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-mono bg-slate-900/60 text-slate-400 border border-slate-700/50 hover:border-cyan-500/40 hover:text-cyan-300 transition-all"
          >
            <Command className="w-3.5 h-3.5" />
            <span>Cmd+K</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={onToggleMute}
            onMouseEnter={() => soundEngine.playSynapticPop()}
            className="p-2 rounded-xl text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/30 transition-all"
            title={isMuted ? 'Unmute Audio Synth' : 'Mute Audio Synth'}
          >
            {isMuted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5 text-cyan-400" />}
          </button>

          {/* Theme Switch */}
          <button
            onClick={onToggleTheme}
            onMouseEnter={() => soundEngine.playSynapticPop()}
            className="p-2 rounded-xl text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/30 transition-all"
            title="Toggle Theme"
          >
            {isDark ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5" />}
          </button>

          {/* Resume CTA */}
          <button
            onClick={() => {
              soundEngine.playParticleBurst();
              onOpenResume();
            }}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:shadow-[0_0_30px_rgba(56,189,248,0.7)] hover:scale-105 transition-all"
          >
            Resume
          </button>
        </div>
      </header>

      {/* Vertical Neural Pathway Indicator (Right Edge) */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center gap-4 py-4 px-2 rounded-full glass-panel border border-cyan-500/20">
        {SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={`nav-dot-${section.id}`}
              onClick={() => {
                soundEngine.playWarpWhoosh();
                onNavigate(section.id);
              }}
              onMouseEnter={() => soundEngine.playSynapticPop()}
              className="group relative flex items-center justify-center"
              title={section.clusterTitle}
            >
              <span
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-cyan-400 ring-4 ring-cyan-500/30 scale-125'
                    : 'bg-slate-600 group-hover:bg-slate-300'
                }`}
              />
              {/* Tooltip Label */}
              <span className="absolute right-8 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-cyan-300 text-[11px] font-mono px-2.5 py-1 rounded-lg border border-cyan-500/30 whitespace-nowrap pointer-events-none">
                {section.label}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
};
