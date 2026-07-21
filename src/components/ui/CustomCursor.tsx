import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const followInterval = setInterval(() => {
      setTrailPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.2,
        y: prev.y + (pos.y - prev.y) * 0.2,
      }));
    }, 16);

    return () => clearInterval(followInterval);
  }, [pos]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden hidden md:block">
      {/* Main Cursor Dot */}
      <div
        className="fixed w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_15px_#38BDF8] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
      {/* Trailing Synaptic Pulse Ring */}
      <div
        className="fixed w-8 h-8 border border-cyan-500/40 rounded-full shadow-[0_0_20px_rgba(56,189,248,0.2)] -translate-x-1/2 -translate-y-1/2 transition-all duration-150"
        style={{ left: `${trailPos.x}px`, top: `${trailPos.y}px` }}
      />
    </div>
  );
};
