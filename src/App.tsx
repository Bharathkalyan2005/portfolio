import React, { useState, useEffect, useCallback } from 'react';
import { SectionId, ProjectItem } from './types/portfolio';
import { SECTIONS } from './data/portfolioData';
import { soundEngine } from './audio/soundEngine';
import { NeuralCanvas } from './components/3d/NeuralCanvas';
import { Navbar } from './components/ui/Navbar';
import { CustomCursor } from './components/ui/CustomCursor';
import { SystemBootLoader } from './components/ui/SystemBootLoader';
import { CommandMenu } from './components/ui/CommandMenu';
import { ProjectModal } from './components/ui/ProjectModal';
import { ContactFormOverlay } from './components/ui/ContactFormOverlay';
import { ResumeModal } from './components/ui/ResumeModal';

export const App: React.FC = () => {
  const [isBooted, setIsBooted] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('cortex');
  const [isMuted, setIsMuted] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Modals
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Scroll section flight logic
  const navigateSection = useCallback((direction: 'next' | 'prev') => {
    const currentIdx = SECTIONS.findIndex((s) => s.id === activeSection);
    if (direction === 'next' && currentIdx < SECTIONS.length - 1) {
      soundEngine.playWarpWhoosh();
      setActiveSection(SECTIONS[currentIdx + 1].id);
    } else if (direction === 'prev' && currentIdx > 0) {
      soundEngine.playWarpWhoosh();
      setActiveSection(SECTIONS[currentIdx - 1].id);
    }
  }, [activeSection]);

  useEffect(() => {
    let lastWheelTime = 0;
    const handleWheel = (e: WheelEvent) => {
      if (selectedProject || isResumeOpen || isContactOpen || isCommandOpen || !isBooted) return;
      const now = Date.now();
      if (now - lastWheelTime < 600) return; // Debounce fast scroll

      if (e.deltaY > 30) {
        navigateSection('next');
        lastWheelTime = now;
      } else if (e.deltaY < -30) {
        navigateSection('prev');
        lastWheelTime = now;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [navigateSection, selectedProject, isResumeOpen, isContactOpen, isCommandOpen, isBooted]);

  const handleToggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleToggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  if (!isBooted) {
    return <SystemBootLoader onComplete={() => setIsBooted(true)} />;
  }

  return (
    <div className="relative min-h-screen w-full bg-black text-slate-100 font-sans overflow-hidden">
      {/* Neural Custom Cursor */}
      <CustomCursor />

      {/* 3D WebGL Neural Engine Canvas */}
      <NeuralCanvas
        activeSection={activeSection}
        onNavigate={(sectionId) => setActiveSection(sectionId)}
        onSelectProject={(project) => setSelectedProject(project)}
        onOpenContactForm={() => setIsContactOpen(true)}
      />

      {/* Fixed HUD Glassmorphism Header */}
      <Navbar
        activeSection={activeSection}
        onNavigate={(sectionId) => setActiveSection(sectionId)}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenCommand={() => setIsCommandOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Active Cluster Title HUD Banner (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-30 pointer-events-none hidden sm:block">
        <div className="glass-panel px-4 py-2.5 rounded-2xl border border-cyan-500/30">
          <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
            {SECTIONS.find((s) => s.id === activeSection)?.label}
          </div>
          <div className="font-heading font-bold text-sm text-slate-100">
            {SECTIONS.find((s) => s.id === activeSection)?.clusterTitle}
          </div>
        </div>
      </div>

      {/* Navigation Controls HUD (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-30 flex items-center gap-2">
        <button
          onClick={() => navigateSection('prev')}
          onMouseEnter={() => soundEngine.playSynapticPop()}
          className="px-3 py-2 rounded-xl glass-panel text-xs font-mono text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all"
        >
          ▲ PREV CLUSTER
        </button>
        <button
          onClick={() => navigateSection('next')}
          onMouseEnter={() => soundEngine.playSynapticPop()}
          className="px-3 py-2 rounded-xl glass-panel text-xs font-mono text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all"
        >
          ▼ NEXT CLUSTER
        </button>
      </div>

      {/* Modal Overlays */}
      <CommandMenu
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onNavigate={(sec) => setActiveSection(sec)}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContactForm={() => setIsContactOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ContactFormOverlay
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};
