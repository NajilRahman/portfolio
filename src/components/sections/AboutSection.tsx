import React from 'react';
import { profileData } from '../../data/portfolioData';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

const pillars = [
  {
    title: 'FULL-STACK & MOBILE',
    description:
      'Architecting production web and cross-platform apps with Next.js (14–16), React 19, React Native (Expo), Node.js, Express, MongoDB, Fastify, and TypeScript.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    title: 'SYSTEMS, VPS & SECURITY',
    description:
      'Building double-entry accounting ERPs, 150K+ employee payroll pipelines, WebAuthn/SSO gateways, MongoDB Replica Sets, and Ubuntu Linux VPS hosting (Nginx, PM2, SSL/TLS).',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="7" rx="1" />
        <rect x="2" y="14" width="20" height="7" rx="1" />
        <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
        <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
      </svg>
    ),
  },
  {
    title: 'SEO, AEO, GEO & EVENT OPS',
    description:
      'Driving Kozhikode & Kerala search visibility via Technical SEO, AEO, GEO (llms.txt, JSON-LD, Search Console) and commanding 20K+ attendee live QR expo operations.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#D7D7D7] text-[#111111]">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-10">
        {/* Signature Boxed Centered Title */}
        <div className="text-center mb-12">
          <h2 className="section-boxed-title text-xl sm:text-2xl">ABOUT ME</h2>
          <SectionOrnament variant="dark" />
          <p className="text-sm sm:text-base text-[#333333] max-w-3xl mx-auto leading-relaxed mt-6">
            {profileData.bio[0]}
          </p>
        </div>

        {/* High-Contrast Architectural Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {profileData.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 bg-[#E5E5E5] border-2 border-[#000000] transition-transform hover:-translate-y-1"
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#000000] mb-1">
                {metric.value}
              </div>
              <div className="font-display font-bold text-xs uppercase tracking-wider text-[#000000] mb-1">
                {metric.label}
              </div>
              <p className="text-[11px] sm:text-xs text-[#444444] leading-snug">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Engineering Pillars (Classic Reference Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="relative pt-2">
              <div className="text-[#000000]/25 mb-3">{pillar.icon}</div>
              <h3 className="font-display font-bold text-sm sm:text-base tracking-[0.18em] uppercase text-[#000000] mb-3">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Narrative + Current Leadership & Education Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 border-t-2 border-[#000000]/15 items-start">
          <div className="lg:col-span-7 space-y-4 text-sm text-[#2A2A2A] leading-relaxed">
            <p>{profileData.bio[1]}</p>
            <p>{profileData.bio[2]}</p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="p-5 bg-[#000000] text-white">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A3A3A3] mb-1">
                Current Role &bull; Jul. 2026 – Present
              </div>
              <div className="font-display font-bold text-base text-white">
                {profileData.title} @ {profileData.company}
              </div>
              <div className="text-xs text-[#CCCCCC] mt-1">
                Leading 3–5 devs &bull; 7+ live platforms &bull; Thiruvananthapuram / Kozhikode
              </div>
            </div>

            <div className="p-5 bg-[#E5E5E5] border border-[#000000]/30">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#555555] mb-1">
                Education &bull; {profileData.education.period}
              </div>
              <div className="font-display font-bold text-base text-[#000000]">
                {profileData.education.degree} in {profileData.education.field}
              </div>
              <div className="text-xs text-[#444444] mt-1">
                {profileData.education.institution} &bull; {profileData.education.location}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
