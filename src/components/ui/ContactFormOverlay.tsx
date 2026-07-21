import React, { useState } from 'react';
import { X, Send, CheckCircle2, Radio } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';

interface ContactFormOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactFormOverlay: React.FC<ContactFormOverlayProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playParticleBurst();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-slate-900/90 border border-cyan-500/40 rounded-3xl p-6 md:p-8 shadow-[0_0_60px_rgba(56,189,248,0.3)] space-y-6 relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/50"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 mx-auto flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="font-heading text-xl font-bold text-slate-100">
              NEURAL TRANSMISSION SENT
            </h3>
            <p className="text-xs font-mono text-cyan-400/90">
              Data packet transmitted successfully to Kalyan's terminal.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest">
              <Radio className="w-4 h-4 animate-pulse" />
              TRANSMISSION HUB • DIRECT LINK
            </div>
            <h3 className="font-heading text-2xl font-extrabold text-slate-100">
              Send Message to Kalyan
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-mono text-slate-400">YOUR NAME</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Sarah Connor"
                  className="w-full mt-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 text-sm focus:border-cyan-500 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400">YOUR EMAIL</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="sarah@cyberdyne.com"
                  className="w-full mt-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 text-sm focus:border-cyan-500 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400">MESSAGE</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your project, offer, or opportunity..."
                  className="w-full mt-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 text-sm focus:border-cyan-500 outline-none resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 text-white font-heading font-bold text-sm shadow-[0_0_25px_rgba(56,189,248,0.5)] hover:shadow-[0_0_40px_rgba(56,189,248,0.8)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> TRANSMIT DATA PACKET
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
