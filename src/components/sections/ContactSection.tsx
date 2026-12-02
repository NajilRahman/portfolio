import React, { useState } from 'react';
import { profileData } from '../../data/portfolioData';
import { IconGithub, IconLinkedin, IconMail, IconMapPin, IconPhone } from '../ui/MinimalIcons';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('submitting');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\n\nMessage:\n${formData.message}`
    );

    setTimeout(() => {
      setStatus('submitted');
      window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 350);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#D7D7D7] text-[#111111] border-t border-[#000000]/15">
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        {/* Boxed CONTACT Title matching Reference */}
        <div className="text-center mb-14">
          <h2 className="section-boxed-title text-xl sm:text-2xl">CONTACT</h2>
          <SectionOrnament variant="dark" />
          <p className="text-xs sm:text-sm text-[#333333] max-w-xl mx-auto leading-relaxed mt-5">
            Available for senior full-stack engineering roles, IT team leadership, custom enterprise
            web/mobile platforms, Linux VPS infrastructure, and Technical SEO/AEO/GEO consulting
            across Kozhikode, Kerala, and India.
          </p>
        </div>

        {/* Classic Signature Left+Bottom Bordered Form */}
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6 mb-16">
          <div>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="ENTER YOUR NAME*"
              aria-label="Your Name"
              className="w-full px-4 py-3 bg-transparent border-l-4 border-b-4 border-[#000000] text-sm font-display font-semibold text-[#000000] placeholder-[#555555] focus:outline-none focus:bg-white/40 transition-colors"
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
              className="w-full px-4 py-3 bg-transparent border-l-4 border-b-4 border-[#000000] text-sm font-display font-semibold text-[#000000] placeholder-[#555555] focus:outline-none focus:bg-white/40 transition-colors"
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
              className="w-full px-4 py-3 bg-transparent border-l-4 border-b-4 border-[#000000] text-sm font-display font-semibold text-[#000000] placeholder-[#555555] focus:outline-none focus:bg-white/40 transition-colors"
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
              className="w-full px-4 py-3 bg-transparent border-l-4 border-b-4 border-[#000000] text-sm font-display font-semibold text-[#000000] placeholder-[#555555] focus:outline-none focus:bg-white/40 transition-colors resize-none"
              required
            />
          </div>

          <div className="pt-4 text-center">
            {status === 'submitted' ? (
              <div className="inline-block px-6 py-3 bg-[#000000] text-white font-mono text-xs font-bold uppercase tracking-wider">
                Mail draft opened — thank you for reaching out!
              </div>
            ) : (
              <button
                type="submit"
                className="px-10 py-3 border-x-4 border-[#000000] font-display font-bold text-xs tracking-[0.25em] uppercase text-[#000000] hover:bg-[#000000] hover:text-white transition-colors cursor-pointer"
              >
                {status === 'submitting' ? 'OPENING...' : 'SUBMIT'}
              </button>
            )}
          </div>
        </form>

        {/* Direct Contact Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 border-t-2 border-[#000000]/15 text-xs">
          <a
            href={`mailto:${profileData.email}`}
            className="p-4 bg-[#E5E5E5] border border-[#000000]/25 hover:border-[#000000] flex items-center gap-3 transition-colors"
          >
            <IconMail size={18} className="text-[#000000] shrink-0" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase text-[#555555]">Email</div>
              <div className="font-bold text-[#000000] truncate">{profileData.email}</div>
            </div>
          </a>

          <a
            href={`tel:${profileData.phone}`}
            className="p-4 bg-[#E5E5E5] border border-[#000000]/25 hover:border-[#000000] flex items-center gap-3 transition-colors"
          >
            <IconPhone size={18} className="text-[#000000] shrink-0" />
            <div>
              <div className="font-mono text-[10px] uppercase text-[#555555]">Phone / WhatsApp</div>
              <div className="font-bold text-[#000000]">{profileData.phone}</div>
            </div>
          </a>

          <div className="p-4 bg-[#E5E5E5] border border-[#000000]/25 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <IconMapPin size={18} className="text-[#000000] shrink-0" />
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase text-[#555555]">Location</div>
                <div className="font-bold text-[#000000] truncate">Kozhikode &amp; TVM, Kerala</div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-1.5 bg-[#000000] text-white hover:bg-[#333333]"
              >
                <IconGithub size={14} />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-1.5 bg-[#000000] text-white hover:bg-[#333333]"
              >
                <IconLinkedin size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Portfolio CV Download Bar */}
        <div className="mt-6 p-5 bg-[#000000] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B5B5B5]">
              Updated Dec. 2026 &bull; FlumenX &amp; Luvid Technologies
            </div>
            <div className="font-display font-bold text-sm sm:text-base text-white">
              Engineering Resume (PDF)
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/NAJIL_RAHMAN_PM_2Page.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 border border-white/40 text-xs font-display font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[#000000] transition-colors"
            >
              Preview CV
            </a>
            <a
              href="/NAJIL_RAHMAN_PM_2Page.pdf"
              download="Najil_Rahman_PM_CV.pdf"
              className="px-4 py-2 bg-white text-[#000000] text-xs font-display font-bold uppercase tracking-wider hover:bg-[#D7D7D7] transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
