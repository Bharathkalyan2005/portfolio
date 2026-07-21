import React, { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { 
  Code2, Database, Atom, FileCode, Server, BarChart3, Table, Brain, Layout, GitBranch, Layers, Flame, Globe, Terminal 
} from 'lucide-react';

export const MarqueeSection: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-4 h-4 text-[#7DF9FF]" />;
      case 'Database': return <Database className="w-4 h-4 text-[#7DF9FF]" />;
      case 'Atom': return <Atom className="w-4 h-4 text-[#7DF9FF]" />;
      case 'FileCode': return <FileCode className="w-4 h-4 text-[#7DF9FF]" />;
      case 'Server': return <Server className="w-4 h-4 text-[#7DF9FF]" />;
      case 'BarChart3': return <BarChart3 className="w-4 h-4 text-[#7DF9FF]" />;
      case 'Table': return <Table className="w-4 h-4 text-[#7DF9FF]" />;
      case 'Brain': return <Brain className="w-4 h-4 text-[#7DF9FF]" />;
      case 'Layout': return <Layout className="w-4 h-4 text-[#7DF9FF]" />;
      case 'GitBranch': return <GitBranch className="w-4 h-4 text-[#7DF9FF]" />;
      case 'Layers': return <Layers className="w-4 h-4 text-[#7DF9FF]" />;
      case 'Flame': return <Flame className="w-4 h-4 text-[#7DF9FF]" />;
      case 'Globe': return <Globe className="w-4 h-4 text-[#7DF9FF]" />;
      case 'Terminal': return <Terminal className="w-4 h-4 text-[#7DF9FF]" />;
      default: return <Code2 className="w-4 h-4 text-[#7DF9FF]" />;
    }
  };

  // Tripled tech items array for infinite marquee
  const items = [...PORTFOLIO_DATA.techStack, ...PORTFOLIO_DATA.techStack, ...PORTFOLIO_DATA.techStack];

  const parallaxOffset = scrollY * 0.12;

  return (
    <div className="w-full py-10 overflow-hidden border-y border-white/10 bg-[#0A0E12]/90 relative z-20">
      <div
        className="flex gap-6 whitespace-nowrap will-change-transform animate-marquee"
        style={{
          transform: `translateX(-${parallaxOffset % 300}px)`
        }}
      >
        {items.map((tech, index) => (
          <div
            key={`${tech.name}-${index}`}
            className="glass-panel px-6 py-3 rounded-full flex items-center gap-3 font-mono text-sm text-gray-200 border border-[#7DF9FF]/20 shrink-0 hover:border-[#7DF9FF] hover:bg-[#7DF9FF]/10 transition-colors duration-200 shadow-md"
          >
            {getIcon(tech.icon)}
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
