import React, { useState } from 'react';
import { X, Download, Copy, Check, Briefcase, GraduationCap, Award, Mail, Phone, MapPin } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, SKILL_CATEGORIES, CERTIFICATIONS } from '../../data/portfolioData';
import { soundEngine } from '../../audio/soundEngine';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopySummary = () => {
    soundEngine.playParticleBurst();
    const text = `${PERSONAL_INFO.name}\n${PERSONAL_INFO.title}\n${PERSONAL_INFO.email} | ${PERSONAL_INFO.phone}\n\nBIO:\n${PERSONAL_INFO.bio}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-slate-900/95 border border-cyan-500/40 rounded-3xl p-6 md:p-8 shadow-[0_0_60px_rgba(56,189,248,0.3)] space-y-6 max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-slate-100">
              {PERSONAL_INFO.name}
            </h2>
            <p className="text-xs font-mono text-cyan-400 mt-1">
              {PERSONAL_INFO.roles.join(' • ')}
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-400 mt-3">
              <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-cyan-400" /> {PERSONAL_INFO.email}</span>
              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-cyan-400" /> {PERSONAL_INFO.phone}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-cyan-400" /> {PERSONAL_INFO.location}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopySummary}
              className="px-3.5 py-2 rounded-xl bg-slate-800 text-xs font-mono text-slate-200 border border-slate-700 hover:border-cyan-500/40 flex items-center gap-1.5"
            >
              {copied ? <Check className="w-4 h-4 text-teal-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy Summary'}
            </button>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                soundEngine.playParticleBurst();
                alert('Resume file download initiated!');
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-xs font-semibold text-white shadow-[0_0_15px_rgba(56,189,248,0.4)] flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" /> Download PDF
            </a>
          </div>
        </div>

        {/* Executive Bio */}
        <div>
          <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2">
            Executive Summary
          </h3>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
            {PERSONAL_INFO.bio}
          </p>
        </div>

        {/* Experience Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
            <Briefcase className="w-4 h-4" /> Career Experience
          </h3>
          <div className="space-y-4">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-100">{exp.role}</h4>
                    <div className="text-xs text-cyan-400">{exp.company} • {exp.location}</div>
                  </div>
                  <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                </div>
                <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                  {exp.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
            <Award className="w-4 h-4" /> Verified Credentials
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
                <div className="font-semibold text-slate-200">{cert.title}</div>
                <div className="text-[11px] text-cyan-400">{cert.issuer} ({cert.date})</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
