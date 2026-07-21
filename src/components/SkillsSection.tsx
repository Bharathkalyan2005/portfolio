import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SkillsRadarChart } from './SkillsRadar';
import { Code, Brain, BarChart2, Globe, Database, Wrench, Grid, Activity } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'radar'>('grid');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code className="w-6 h-6 text-[#7DF9FF]" />;
      case 'Brain': return <Brain className="w-6 h-6 text-[#4C7CF0]" />;
      case 'BarChart2': return <BarChart2 className="w-6 h-6 text-[#7DF9FF]" />;
      case 'Globe': return <Globe className="w-6 h-6 text-[#4C7CF0]" />;
      case 'Database': return <Database className="w-6 h-6 text-[#7DF9FF]" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-[#4C7CF0]" />;
      default: return <Code className="w-6 h-6 text-[#7DF9FF]" />;
    }
  };

  return (
    <section id="skills" className="relative py-28 bg-[#0D1218] px-6 md:px-12 z-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        {/* Header with View Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-black uppercase tracking-tight text-[10vw] sm:text-[8vw] md:text-[5.5rem] font-space text-white"
            >
              Technical <span className="glow-text">Toolkit</span>
            </motion.h2>
            <p className="text-gray-400 font-mono text-xs uppercase tracking-widest mt-2">
              Technologies, Frameworks & Analytics Libraries
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-full border border-white/10 w-fit">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs transition ${
                viewMode === 'grid' ? 'bg-[#7DF9FF] text-[#0A0E12] font-bold shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
            <button
              onClick={() => setViewMode('radar')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs transition ${
                viewMode === 'radar' ? 'bg-[#7DF9FF] text-[#0A0E12] font-bold shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Skill Radar</span>
            </button>
          </div>
        </div>

        {/* Content View */}
        {viewMode === 'radar' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <SkillsRadarChart />
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_DATA.skills.map((sc, index) => (
              <motion.div
                key={sc.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-panel p-6 sm:p-8 border border-[#7DF9FF]/15 hover:border-[#7DF9FF]/40 transition-all duration-300 shadow-xl space-y-4 group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    {getCategoryIcon(sc.iconName)}
                  </div>
                  <h3 className="text-lg font-bold text-white font-space">
                    {sc.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {sc.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs text-[#B8C4D9] bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg group-hover:border-[#7DF9FF]/30 group-hover:text-white transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
