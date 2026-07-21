import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ContactButton } from './Buttons';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Mail, Github, Linkedin, Copy, Check, Send, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.7 }
    });
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-32 bg-[#0A0E12] px-6 md:px-12 z-20 border-t border-white/10 text-center overflow-hidden">
      {/* Background Glow Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#7DF9FF]/10 via-[#4C7CF0]/10 to-[#FF6B9D]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto space-y-12">
        {/* Glow Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-4"
        >
          <span className="font-mono text-xs text-[#7DF9FF] uppercase tracking-widest px-4 py-1.5 rounded-full bg-[#7DF9FF]/10 border border-[#7DF9FF]/30">
            Available For Opportunities
          </span>
          <h2 className="glow-text font-black uppercase tracking-tight text-[10vw] sm:text-[8vw] md:text-[6rem] font-space leading-none">
            Let's build <br /> something.
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg max-w-xl mx-auto pt-2">
            Whether you have a full-stack project, an AI model to train, or a dataset needing clarity — I'm ready to ship.
          </p>
        </motion.div>

        {/* Email Quick Copy Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-3 glass-panel px-6 py-3 border border-[#7DF9FF]/30 rounded-full text-white font-mono text-sm shadow-xl"
        >
          <Mail className="w-4 h-4 text-[#7DF9FF]" />
          <span>{PORTFOLIO_DATA.email}</span>
          <button
            onClick={handleCopyEmail}
            className="p-1.5 rounded-full bg-white/10 hover:bg-[#7DF9FF]/20 text-[#7DF9FF] transition"
            title="Copy email to clipboard"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </motion.div>

        {/* Social Icon Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center items-center gap-4"
        >
          <a
            href={PORTFOLIO_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-full glass-panel border border-[#7DF9FF]/20 text-gray-300 hover:text-[#7DF9FF] hover:border-[#7DF9FF] transition-all duration-300 hover:-translate-y-1"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={PORTFOLIO_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-full glass-panel border border-[#7DF9FF]/20 text-gray-300 hover:text-[#7DF9FF] hover:border-[#7DF9FF] transition-all duration-300 hover:-translate-y-1"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.email}`}
            className="p-4 rounded-full glass-panel border border-[#7DF9FF]/20 text-gray-300 hover:text-[#7DF9FF] hover:border-[#7DF9FF] transition-all duration-300 hover:-translate-y-1"
            aria-label="Send Direct Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Interactive Direct Message Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          onSubmit={handleSubmit}
          className="glass-panel p-6 sm:p-10 border border-[#7DF9FF]/20 rounded-3xl max-w-xl mx-auto text-left space-y-4 shadow-2xl"
        >
          <h3 className="font-space font-bold text-white text-lg">Send a Direct Message</h3>

          {formSent ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-mono flex items-center gap-3">
              <Sparkles className="w-5 h-5" />
              <span>Thank you! Message received. I'll get back to you shortly.</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DF9FF] transition font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">Your Email</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DF9FF] transition font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Project Details or Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Hi Bharath, let's discuss a potential project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#7DF9FF] transition font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#7DF9FF] to-[#4C7CF0] text-[#0A0E12] font-mono font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 hover:opacity-90 transition shadow-lg"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </>
          )}
        </motion.form>

        {/* Footer Copyright */}
        <div className="pt-16 border-t border-white/5 text-xs font-mono text-gray-500 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
          <span>© {new Date().getFullYear()} Chapala Bharath Kalyan. Built with React, TypeScript & Tailwind CSS.</span>
          <span className="hidden sm:inline">·</span>
          <a
            href={PORTFOLIO_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7DF9FF]/80 hover:text-[#7DF9FF] underline transition"
          >
            github.com/Bharathkalyan2005
          </a>
        </div>
      </div>
    </section>
  );
};
