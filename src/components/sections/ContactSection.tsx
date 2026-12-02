import React, { useState } from 'react';
import { profileData } from '../../data/portfolioData';
import { IconGithub, IconLinkedin, IconMail, IconMapPin, IconPhone } from '../ui/MinimalIcons';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [submitNote, setSubmitNote] = useState<string>(
    'Message received — thank you for reaching out!'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('submitting');
    const payload = { ...formData };

    try {
      const response = await fetch('/.netlify/functions/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSubmitNote('Message sent directly to inbox — thank you for reaching out!');
        setStatus('submitted');
        setFormData({ name: '', email: '', phone: '', message: '' });
        return;
      }
    } catch {
      // Fallback to mailto draft when running locally without Netlify Functions
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${payload.name}`);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'N/A'}\n\nMessage:\n${payload.message}`
    );
    setSubmitNote('Mail draft opened — thank you for reaching out!');
    setStatus('submitted');
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 lg:py-28 bg-[#D7D7D7] text-[#111111] border-t border-black/15"
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="section-boxed-title text-lg sm:text-2xl">CONTACT</h2>
          <SectionOrnament variant="dark" />
          <p className="text-xs sm:text-sm text-[#27272A] max-w-xl mx-auto leading-relaxed mt-4 sm:mt-5">
            Available for senior full-stack engineering roles, IT team leadership, custom enterprise
            web/mobile platforms, Linux VPS infrastructure, and Technical SEO/AEO/GEO consulting
            across Kozhikode, Kerala, and India.
          </p>
        </div>

        {/* Left+Bottom Bordered Architectural Form */}
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6 mb-16">
          <div>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="ENTER YOUR NAME*"
              aria-label="Your Name"
              className="w-full px-4 py-3 bg-transparent border-l-4 border-b-4 border-[#111111] focus:border-[#D94E28] text-sm font-display font-semibold text-[#111111] placeholder-[#52525B] focus:outline-none focus:bg-white/40 transition-colors"
              required
            />
          </div>

          <div>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="ENTER YOUR EMAIL*"
              aria-label="Your Email"
              className="w-full px-4 py-3 bg-transparent border-l-4 border-b-4 border-[#111111] focus:border-[#D94E28] text-sm font-display font-semibold text-[#111111] placeholder-[#52525B] focus:outline-none focus:bg-white/40 transition-colors"
              required
            />
          </div>

          <div>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="PHONE NUMBER"
              aria-label="Phone Number"
              className="w-full px-4 py-3 bg-transparent border-l-4 border-b-4 border-[#111111] focus:border-[#D94E28] text-sm font-display font-semibold text-[#111111] placeholder-[#52525B] focus:outline-none focus:bg-white/40 transition-colors"
            />
          </div>

          <div>
            <textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="YOUR MESSAGE*"
              aria-label="Your Message"
              className="w-full px-4 py-3 bg-transparent border-l-4 border-b-4 border-[#111111] focus:border-[#D94E28] text-sm font-display font-semibold text-[#111111] placeholder-[#52525B] focus:outline-none focus:bg-white/40 transition-colors resize-none"
              required
            />
          </div>

          <div className="pt-4 text-center">
            {status === 'submitted' ? (
              <div className="inline-block px-6 py-3 bg-[#16A34A] text-white font-mono text-xs font-bold uppercase tracking-wider">
                {submitNote}
              </div>
            ) : (
              <button
                type="submit"
                className="px-10 py-3 border-x-4 border-[#111111] font-display font-bold text-xs tracking-[0.25em] uppercase text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                {status === 'submitting' ? 'OPENING...' : 'SUBMIT'}
              </button>
            )}
          </div>
        </form>

        {/* Direct Contact Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 border-t border-black/15 text-xs">
          <a
            href={`mailto:${profileData.email}`}
            className="p-4 bg-[#EFEFEF] border border-black/15 hover:border-[#EA4335] flex items-center gap-3 transition-colors"
          >
            <IconMail size={18} className="text-[#EA4335] shrink-0" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase text-[#52525B]">Email</div>
              <div className="font-bold text-[#111111] truncate">{profileData.email}</div>
            </div>
          </a>

          <a
            href={`tel:${profileData.phone}`}
            className="p-4 bg-[#EFEFEF] border border-black/15 hover:border-[#16A34A] flex items-center gap-3 transition-colors"
          >
            <IconPhone size={18} className="text-[#16A34A] shrink-0" />
            <div>
              <div className="font-mono text-[10px] uppercase text-[#52525B]">Phone / WhatsApp</div>
              <div className="font-bold text-[#111111]">{profileData.phone}</div>
            </div>
          </a>

          <div className="p-4 bg-[#EFEFEF] border border-black/15 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <IconMapPin size={18} className="text-[#2563EB] shrink-0" />
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase text-[#52525B]">Location</div>
                <div className="font-bold text-[#111111] truncate">Kozhikode &amp; TVM, Kerala</div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-1.5 bg-[#181717] text-white hover:opacity-80"
              >
                <IconGithub size={14} />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-1.5 bg-[#0A66C2] text-white hover:opacity-80"
              >
                <IconLinkedin size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Portfolio CV Download Bar */}
        <div className="mt-6 p-4 sm:p-5 bg-[#111111] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D94E28] font-bold">
              Updated Dec. 2026 &bull; FlumenX &amp; Luvid Technologies
            </div>
            <div className="font-display font-bold text-sm sm:text-base text-white mt-0.5">
              Engineering Resume (PDF)
            </div>
          </div>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href="/NAJIL_RAHMAN_PM_2Page.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 sm:py-2 border border-white/30 text-xs font-display font-bold uppercase tracking-wider text-center text-white hover:bg-white hover:text-[#111111] transition-colors"
            >
              Preview CV
            </a>
            <a
              href="/NAJIL_RAHMAN_PM_2Page.pdf"
              download="Najil_Rahman_PM_CV.pdf"
              className="px-4 py-2.5 sm:py-2 bg-[#D94E28] text-white text-xs font-display font-bold uppercase tracking-wider text-center hover:bg-[#B93D1B] transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
