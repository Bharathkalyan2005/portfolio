import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, ExternalLink, Mail, Phone, MapPin, Award, BookOpen, Briefcase, Code } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0D1218] border border-[#7DF9FF]/20 rounded-2xl p-6 sm:p-10 text-left shadow-2xl text-gray-200"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs font-mono text-gray-400 ml-2">resume_bharath_kalyan.pdf</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-mono text-[#7DF9FF] border border-[#7DF9FF]/30 transition"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Print / Save PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Container */}
          <div className="space-y-8 font-sans">
            {/* Header / Bio */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-6 gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold font-space text-white tracking-tight">
                  {PORTFOLIO_DATA.fullName}
                </h1>
                <p className="text-[#7DF9FF] font-mono text-sm mt-1">{PORTFOLIO_DATA.title}</p>
                <p className="text-gray-400 text-xs mt-1">{PORTFOLIO_DATA.degree} · {PORTFOLIO_DATA.cgpa} CGPA</p>
              </div>
              <div className="text-xs font-mono text-gray-300 space-y-1">
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#7DF9FF]" />
                  {PORTFOLIO_DATA.email}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#7DF9FF]" />
                  {PORTFOLIO_DATA.location}
                </p>
                <p className="flex items-center gap-2">
                  <ExternalLink className="w-3.5 h-3.5 text-[#7DF9FF]" />
                  Available for Full-Stack & AI Roles
                </p>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h2 className="text-sm font-mono uppercase tracking-widest text-[#7DF9FF] mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Professional Summary
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed font-light">
                {PORTFOLIO_DATA.bio}
              </p>
            </div>

            {/* Work Experience */}
            <div>
              <h2 className="text-sm font-mono uppercase tracking-widest text-[#7DF9FF] mb-4 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Work Experience
              </h2>
              <div className="space-y-6">
                {PORTFOLIO_DATA.experiences.map((exp) => (
                  <div key={exp.id} className="border-l-2 border-[#7DF9FF]/30 pl-4 space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <h3 className="font-semibold text-white text-base">{exp.role}</h3>
                      <span className="text-xs font-mono text-gray-400">{exp.dates}</span>
                    </div>
                    <p className="text-xs font-mono text-[#7DF9FF]">{exp.company}</p>
                    <ul className="list-disc list-inside text-xs text-gray-300 space-y-1 font-light pt-1">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Projects */}
            <div>
              <h2 className="text-sm font-mono uppercase tracking-widest text-[#7DF9FF] mb-4 flex items-center gap-2">
                <Code className="w-4 h-4" /> Selected Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PORTFOLIO_DATA.projects.map((proj) => (
                  <div key={proj.id} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-white text-sm">{proj.title}</h3>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#7DF9FF]/10 text-[#7DF9FF]">
                        {proj.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 font-light">{proj.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.stack.map((s, i) => (
                        <span key={i} className="text-[10px] font-mono text-gray-400 bg-white/5 px-2 py-0.5 rounded">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <h2 className="text-sm font-mono uppercase tracking-widest text-[#7DF9FF] mb-4 flex items-center gap-2">
                <Award className="w-4 h-4" /> Technical Skills & Tools
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PORTFOLIO_DATA.skills.map((sc, i) => (
                  <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/5">
                    <p className="text-xs font-mono text-[#7DF9FF] font-medium">{sc.category}</p>
                    <p className="text-xs text-gray-300 mt-1">{sc.skills.join(', ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
