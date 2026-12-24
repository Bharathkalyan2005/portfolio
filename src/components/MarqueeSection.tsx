import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import {
  Code2, Database, Atom, FileCode, FileCode2, Server, BarChart3, Table, Brain, Layout, GitBranch, Layers, Globe, Terminal, Zap, Sparkles, Search
} from 'lucide-react';

export const MarqueeSection: React.FC = () => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';

  const pillColors = ['#FFD84D', '#6FE8E0', '#A8F5A2', '#FFB3D1', '#FFFFFF'];

  const getIcon = (iconName: string) => {
    const size = 'w-4 h-4';
    switch (iconName) {
      case 'Code2': return <Code2 className={size} />;
      case 'Database': return <Database className={size} />;
      case 'Atom': return <Atom className={size} />;
      case 'FileCode': return <FileCode className={size} />;
      case 'FileCode2': return <FileCode2 className={size} />;
      case 'Server': return <Server className={size} />;
      case 'BarChart3': return <BarChart3 className={size} />;
      case 'Table': return <Table className={size} />;
      case 'Brain': return <Brain className={size} />;
      case 'Layout': return <Layout className={size} />;
      case 'GitBranch': return <GitBranch className={size} />;
      case 'Layers': return <Layers className={size} />;
      case 'Zap': return <Zap className={size} />;
      case 'Sparkles': return <Sparkles className={size} />;
      case 'Search': return <Search className={size} />;
      case 'Globe': return <Globe className={size} />;
      case 'Terminal': return <Terminal className={size} />;
      default: return <Code2 className={size} />;
    }
  };

  // Tripled for infinite marquee
  const items = [
    ...PORTFOLIO_DATA.techStack,
    ...PORTFOLIO_DATA.techStack,
    ...PORTFOLIO_DATA.techStack,
  ];

  return (
    <div
      className="w-full py-5 overflow-hidden relative"
      style={{
        backgroundColor: isDark ? '#111111' : '#FFD84D',
        borderTop: `3px solid ${ink}`,
        borderBottom: `3px solid ${ink}`,
      }}
    >
      <div className="flex gap-4 whitespace-nowrap will-change-transform animate-marquee">
        {items.map((tech, index) => {
          const colorIdx = index % pillColors.length;
          const isNeutral = colorIdx === 4;
          const bgColor = isNeutral ? (isDark ? '#222222' : '#FFFFFF') : pillColors[colorIdx];
          const textColor = isNeutral && isDark ? '#FFFFFF' : '#111111';
          return (
            <div
              key={`${tech.name}-${index}`}
              className="flex items-center gap-2.5 px-4 py-2 shrink-0 font-poppins font-bold text-sm"
              style={{
                background: bgColor,
                border: `2px solid ${ink}`,
                borderRadius: '8px',
                boxShadow: `3px 3px 0px ${shadowColor}`,
                color: textColor,
              }}
            >
              <span style={{ color: textColor }}>{getIcon(tech.icon)}</span>
              {tech.name}
            </div>
          );
        })}
      </div>
    </div>
  );
};
