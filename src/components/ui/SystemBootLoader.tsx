import React, { useState, useEffect } from 'react';
import { Cpu, Sparkles, CheckCircle2 } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';

interface SystemBootLoaderProps {
  onComplete: () => void;
}

export const SystemBootLoader: React.FC<SystemBootLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logIdx, setLogIdx] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const logs = [
    'BOOTING NEURAL SYSTEM v2026.4...',
    'INITIALIZING WEBGL 3D SPATIAL CANVAS...',
    'COMPILING SYNAPTIC SHADERS & GLSL MATRICES...',
    'CONFIGURING WEB AUDIO FREQUENCY SYNTHESIZER...',
    'MAPPING KALYAN NEURAL CLUSTERS (8/8 ONLINE)...',
    'SYSTEM READY. WAITING FOR INTENT...',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsReady(true);
          return 100;
        }
        const next = prev + 5;
        if (next > 20 && logIdx < 1) setLogIdx(1);
        if (next > 40 && logIdx < 2) setLogIdx(2);
        if (next > 65 && logIdx < 3) setLogIdx(3);
        if (next > 85 && logIdx < 4) setLogIdx(4);
        if (next >= 100 && logIdx < 5) setLogIdx(5);
        return next;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [logIdx]);

  const handleEnterWorld = () => {
    soundEngine.init();
    soundEngine.playParticleBurst();
    onComplete();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 text-slate-100 font-sans select-none">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Animated Brand Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 shadow-[0_0_50px_rgba(56,189,248,0.4)] animate-pulse">
          <Cpu className="w-10 h-10" />
        </div>

        <div>
          <h1 className="font-heading text-2xl md:text-3xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 neural-glow-text">
            THE NEURAL ARCHITECT
          </h1>
          <p className="text-xs font-mono text-cyan-400/80 mt-1 tracking-widest uppercase">
            CHAPALA BHARATH KALYAN • 3D SPATIAL PORTFOLIO
          </p>
        </div>

        {/* Progress Bar & Status */}
        <div className="space-y-3">
          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-cyan-500/30">
            <div
              className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-teal-400 transition-all duration-150 rounded-full shadow-[0_0_15px_#38BDF8]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>{progress}% LOADED</span>
            <span>{isReady ? 'READY' : 'COMPILING'}</span>
          </div>
        </div>

        {/* Console Log Stream */}
        <div className="h-16 bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-left font-mono text-[11px] text-cyan-400/90 overflow-hidden flex items-center gap-2">
          {isReady ? (
            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          ) : (
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin shrink-0" />
          )}
          <span>{logs[logIdx]}</span>
        </div>

        {/* Enter World Button */}
        {isReady && (
          <button
            onClick={handleEnterWorld}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-heading font-bold tracking-wider text-sm shadow-[0_0_35px_rgba(56,189,248,0.6)] hover:shadow-[0_0_50px_rgba(56,189,248,0.9)] hover:scale-105 transition-all"
          >
            ENTER THE NEURAL WORLD ➔
          </button>
        )}
      </div>
    </div>
  );
};
