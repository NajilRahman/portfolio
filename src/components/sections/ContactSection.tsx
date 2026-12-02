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

        {/* Smooth Tactile Contact Form Card */}
        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto p-5 sm:p-8 rounded-2xl bg-white/85 border border-black/10 shadow-sm space-y-4 sm:space-y-5 mb-10 sm:mb-14"
        >
          <div>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your Name*"
              aria-label="Your Name"
              className="w-full px-4 py-3.5 rounded-xl bg-[#F7F7F8] border border-black/12 focus:border-[#D94E28] focus:ring-2 focus:ring-[#D94E28]/15 focus:bg-white text-sm font-sans font-medium text-[#111111] placeholder-[#71717A] focus:outline-none transition-all"
              required
            />
          </div>

          <div>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Your Email Address*"
              aria-label="Your Email"
              className="w-full px-4 py-3.5 rounded-xl bg-[#F7F7F8] border border-black/12 focus:border-[#D94E28] focus:ring-2 focus:ring-[#D94E28]/15 focus:bg-white text-sm font-sans font-medium text-[#111111] placeholder-[#71717A] focus:outline-none transition-all"
              required
            />
          </div>

          <div>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Phone Number (Optional)"
              aria-label="Phone Number"
              className="w-full px-4 py-3.5 rounded-xl bg-[#F7F7F8] border border-black/12 focus:border-[#D94E28] focus:ring-2 focus:ring-[#D94E28]/15 focus:bg-white text-sm font-sans font-medium text-[#111111] placeholder-[#71717A] focus:outline-none transition-all"
            />
          </div>

          <div>
            <textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell me about your project, role, or requirement*"
              aria-label="Your Message"
              className="w-full px-4 py-3.5 rounded-xl bg-[#F7F7F8] border border-black/12 focus:border-[#D94E28] focus:ring-2 focus:ring-[#D94E28]/15 focus:bg-white text-sm font-sans font-medium text-[#111111] placeholder-[#71717A] focus:outline-none transition-all resize-none"
              required
            />
          </div>

          <div className="pt-2 text-center">
            {status === 'submitted' ? (
              <div className="inline-block px-6 py-3 rounded-xl bg-[#16A34A] text-white font-mono text-xs font-bold uppercase tracking-wider shadow-xs">
                {submitNote}
              </div>
            ) : (
              <button
                type="submit"
                className="w-full sm:w-auto px-10 py-3.5 rounded-xl bg-[#111111] font-display font-bold text-xs tracking-[0.2em] uppercase text-white hover:bg-[#D94E28] transition-all duration-300 shadow-sm cursor-pointer"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            )}
          </div>
        </form>

        {/* Direct Contact Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-8 border-t border-black/10 text-xs">
          <a
            href={`mailto:${profileData.email}`}
            className="p-4 rounded-2xl bg-white/85 border border-black/10 hover:border-[#EA4335] shadow-xs hover:shadow-md flex items-center gap-3 transition-all duration-300"
          >
            <IconMail size={18} className="text-[#EA4335] shrink-0" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase text-[#52525B]">Email</div>
              <div className="font-bold text-[#111111] truncate">{profileData.email}</div>
            </div>
          </a>

          <a
            href={`tel:${profileData.phone}`}
            className="p-4 rounded-2xl bg-white/85 border border-black/10 hover:border-[#16A34A] shadow-xs hover:shadow-md flex items-center gap-3 transition-all duration-300"
          >
            <IconPhone size={18} className="text-[#16A34A] shrink-0" />
            <div>
              <div className="font-mono text-[10px] uppercase text-[#52525B]">Phone / WhatsApp</div>
              <div className="font-bold text-[#111111]">{profileData.phone}</div>
            </div>
          </a>

          <div className="p-4 rounded-2xl bg-white/85 border border-black/10 shadow-xs flex items-center justify-between gap-3">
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
                className="p-2 rounded-lg bg-[#181717] text-white hover:opacity-85 transition-opacity"
              >
                <IconGithub size={14} />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg bg-[#0A66C2] text-white hover:opacity-85 transition-opacity"
              >
                <IconLinkedin size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Portfolio CV Download Bar */}
        <div className="mt-5 sm:mt-6 p-4 sm:p-6 rounded-2xl bg-[#111111] text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
              className="px-4 py-2.5 sm:py-2 rounded-xl border border-white/25 text-xs font-display font-bold uppercase tracking-wider text-center text-white hover:bg-white hover:text-[#111111] transition-colors"
            >
              Preview CV
            </a>
            <a
              href="/NAJIL_RAHMAN_PM_2Page.pdf"
              download="Najil_Rahman_PM_CV.pdf"
              className="px-4 py-2.5 sm:py-2 rounded-xl bg-[#D94E28] text-white text-xs font-display font-bold uppercase tracking-wider text-center hover:bg-[#B93D1B] transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
