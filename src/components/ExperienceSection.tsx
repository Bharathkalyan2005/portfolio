import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-28 bg-[#0D1218] rounded-t-[48px] border-t border-white/10 z-10 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-black uppercase tracking-tight text-[10vw] sm:text-[8vw] md:text-[6rem] font-space text-white"
          >
            Work <span className="glow-text">Experience</span>
          </motion.h2>
          <p className="text-gray-400 font-mono text-xs uppercase tracking-widest mt-2">
            Engineering · AI Development · Data Analytics
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative border-l-2 border-[#7DF9FF]/30 ml-4 sm:ml-8 md:ml-12 space-y-12 pl-6 sm:pl-10">
          {PORTFOLIO_DATA.experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="relative group"
            >
              {/* Glowing Dot Marker on Timeline */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-6 w-4 h-4 rounded-full bg-[#7DF9FF] border-4 border-[#0D1218] group-hover:scale-125 transition-transform duration-300 shadow-[0_0_12px_rgba(125,249,255,0.8)]" />

              {/* Experience Glass Panel Card */}
              <div className="glass-panel p-6 sm:p-8 border border-[#7DF9FF]/15 hover:border-[#7DF9FF]/40 transition-all duration-300 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-space">
                      {exp.role}
                    </h3>
                    <p className="text-[#7DF9FF] font-mono text-sm font-semibold mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 w-fit">
                    <Calendar className="w-3.5 h-3.5 text-[#7DF9FF]" />
                    <span>{exp.dates}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5 pt-2">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-sm text-[#B8C4D9] font-light leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#7DF9FF] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
