import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { Mail, Github, Linkedin, Copy, Check, Send } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { isDark } = useTheme();
  const ink = isDark ? '#FFFFFF' : '#111111';
  const shadowColor = isDark ? '#FFFFFF' : '#111111';
  const bg = isDark ? '#111111' : '#FFFFFF';
  const accentText = isDark ? '#6FE8E0' : '#0F766E';

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${PORTFOLIO_DATA.email}?subject=${subject}&body=${body}`;
  };

  const inputStyle = {
    background: isDark ? '#1A1A1A' : '#F9F9F9',
    border: `2px solid ${ink}`,
    borderRadius: '8px',
    color: ink,
    fontFamily: 'Poppins, sans-serif',
    fontSize: '0.875rem',
    padding: '10px 14px',
    width: '100%',
    outline: 'none',
    transition: 'box-shadow 0.15s ease, border-color 0.15s ease',
  };

  return (
    <section
      id="contact"
      className="relative py-14 md:py-16 px-4 sm:px-6 md:px-10 overflow-hidden"
      style={{ backgroundColor: isDark ? '#1A1A1A' : '#F7F7F7' }}
    >
      {/* Dot background */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(circle, #CCCCCC 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: isDark ? 0.12 : 0.4,
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10 space-y-8">
        {/* Section tag */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-tag w-fit"
          style={{ border: `2px solid ${ink}`, color: '#111111' }}
        >
          📬 Get In Touch
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <h2
            className="font-poppins font-black"
            style={{
              fontSize: 'clamp(2.25rem, 6vw, 4rem)',
              color: ink,
              lineHeight: 1.05,
            }}
          >
            Let's build{' '}
            <span
              style={{
                background: '#FFD84D',
                color: '#111111',
                padding: '2px 12px',
                border: `3px solid ${ink}`,
                borderRadius: '8px',
                boxShadow: `4px 4px 0px ${shadowColor}`,
                display: 'inline-block',
              }}
            >
              something.
            </span>
          </h2>
          <p
            className="font-poppins text-sm sm:text-base max-w-xl"
            style={{ color: isDark ? '#E0E0E0' : '#333333' }}
          >
            Whether you need a Generative AI or RAG application, an ML model, or a full-stack AI product — I'm ready to build.
          </p>

          {/* Available badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 font-poppins font-bold text-xs sm:text-sm"
            style={{
              background: '#A8F5A2',
              border: `2px solid ${ink}`,
              borderRadius: '8px',
              boxShadow: `3px 3px 0px ${shadowColor}`,
              color: '#111111',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-green-700 animate-pulse shrink-0" />
            <span>Open to Work Across India · Willing to Relocate</span>
          </div>
        </motion.div>

        {/* Email copy pill & social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-3 sm:gap-4 flex-wrap"
        >
          <div
            className="flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-5 py-2.5 font-poppins font-semibold text-xs sm:text-sm max-w-full min-w-0"
            style={{
              background: bg,
              border: `3px solid ${ink}`,
              borderRadius: '10px',
              boxShadow: `5px 5px 0px ${shadowColor}`,
              color: ink,
            }}
          >
            <Mail className="w-4 h-4 shrink-0" style={{ color: accentText }} />
            <span className="break-all">{PORTFOLIO_DATA.email}</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Email address copied' : 'Copy email address'}
              className="p-1.5 btn-press shrink-0"
              style={{
                background: '#FFD84D',
                border: `2px solid ${ink}`,
                borderRadius: '6px',
                boxShadow: `2px 2px 0px ${shadowColor}`,
                color: '#111111',
              }}
              title="Copy email"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {[
              {
                href: PORTFOLIO_DATA.github,
                icon: <Github className="w-5 h-5" />,
                label: 'Open Bharath Kalyan GitHub profile',
                color: '#111111',
                textColor: '#FFFFFF',
              },
              {
                href: PORTFOLIO_DATA.linkedin,
                icon: <Linkedin className="w-5 h-5" />,
                label: 'Open Bharath Kalyan LinkedIn profile',
                color: '#6FE8E0',
                textColor: '#111111',
              },
              {
                href: `mailto:${PORTFOLIO_DATA.email}`,
                icon: <Mail className="w-5 h-5" />,
                label: 'Send email to Bharath Kalyan',
                color: '#FFD84D',
                textColor: '#111111',
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                title={s.label}
                className="w-11 h-11 flex items-center justify-center btn-press"
                style={{
                  background: isDark ? '#222222' : s.color,
                  border: `2px solid ${ink}`,
                  borderRadius: '8px',
                  boxShadow: `3px 3px 0px ${shadowColor}`,
                  color: isDark ? '#FFFFFF' : s.textColor,
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          onSubmit={handleSubmit}
          className="p-5 sm:p-8 space-y-4"
          style={{
            background: bg,
            border: `3px solid ${ink}`,
            borderRadius: '12px',
            boxShadow: `8px 8px 0px ${shadowColor}`,
          }}
        >
          <p className="font-hand text-2xl font-bold mb-1" style={{ color: accentText }}>
            Drop me a message! 📝
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-poppins font-bold text-xs mb-1.5"
                style={{ color: ink }}
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Jane Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={inputStyle}
                onFocus={(e) => { (e.target as HTMLElement).style.boxShadow = `4px 4px 0px ${shadowColor}`; }}
                onBlur={(e) => { (e.target as HTMLElement).style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="block font-poppins font-bold text-xs mb-1.5"
                style={{ color: ink }}
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="jane@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={inputStyle}
                onFocus={(e) => { (e.target as HTMLElement).style.boxShadow = `4px 4px 0px ${shadowColor}`; }}
                onBlur={(e) => { (e.target as HTMLElement).style.boxShadow = 'none'; }}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-poppins font-bold text-xs mb-1.5"
              style={{ color: ink }}
            >
              Project Details or Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              placeholder="Hi Bharath, let's discuss a potential project..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              style={{ ...inputStyle, resize: 'vertical' }}
              onFocus={(e) => { (e.target as HTMLElement).style.boxShadow = `4px 4px 0px ${shadowColor}`; }}
              onBlur={(e) => { (e.target as HTMLElement).style.boxShadow = 'none'; }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 flex items-center justify-center gap-2 font-poppins font-black text-sm btn-press"
            style={{
              background: '#6FE8E0',
              border: `3px solid ${ink}`,
              borderRadius: '10px',
              boxShadow: `6px 6px 0px ${shadowColor}`,
              color: '#111111',
            }}
          >
            <Send className="w-4 h-4" />
            Send Message →
          </button>
        </motion.form>

        {/* Footer */}
        <div
          className="pt-6 text-center font-poppins text-xs"
          style={{
            color: isDark ? '#CCCCCC' : '#444444',
            borderTop: `2px solid ${isDark ? '#333333' : '#E5E5E5'}`,
          }}
        >
          <p>
            © {new Date().getFullYear()} Chapala Bharath Kalyan. Built with React, TypeScript & Tailwind CSS.
          </p>
          <a
            href={PORTFOLIO_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold hover:underline mt-1 inline-block"
            style={{ color: accentText }}
          >
            github.com/Bharathkalyan2005
          </a>
        </div>
      </div>
    </section>
  );
};
