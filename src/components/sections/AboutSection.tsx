import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profileData } from '../../data/portfolioData';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

import portraitShirtSmile from '../../assets/photos/portrait-shirt-smile.jpg';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    title: 'FULL-STACK & MOBILE',
    accent: '#2563EB',
    description:
      'Architecting production web and cross-platform apps with Next.js (14–16), React 19, React Native (Expo), Node.js, Express, MongoDB, Fastify, and TypeScript.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    title: 'SYSTEMS, VPS & SECURITY',
    accent: '#D94E28',
    description:
      'Building double-entry accounting ERPs, 150K+ employee payroll pipelines, WebAuthn/SSO gateways, MongoDB Replica Sets, and Ubuntu Linux VPS hosting (Nginx, PM2, SSL/TLS).',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="7" rx="1" />
        <rect x="2" y="14" width="20" height="7" rx="1" />
        <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
        <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
      </svg>
    ),
  },
  {
    title: 'SEO, AEO, GEO & EVENT OPS',
    accent: '#16A34A',
    description:
      'Driving Kozhikode & Kerala search visibility via Technical SEO, AEO, GEO (llms.txt, JSON-LD, Search Console) and commanding 20K+ attendee live QR expo operations.',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

const metricColors = ['#D94E28', '#16A34A', '#2563EB', '#0284C7'];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-editorial-item',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-28 bg-[#D7D7D7] text-[#111111] bg-architectural-grid"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Boxed Header */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="section-boxed-title text-lg sm:text-2xl">ABOUT ME</h2>
          <SectionOrnament variant="dark" />
          <p className="text-xs sm:text-base text-[#27272A] max-w-3xl mx-auto leading-relaxed mt-5 sm:mt-6">
            {profileData.bio[0]}
          </p>
        </div>

        {/* Crisp Architectural Metric Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-14">
          {profileData.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="about-editorial-item p-3.5 sm:p-6 rounded-2xl overflow-hidden bg-white/85 border border-black/10 hover:border-black/30 shadow-xs hover:shadow-md transition-all duration-300"
              style={{ borderTopWidth: '3px', borderTopColor: metricColors[idx % metricColors.length] }}
            >
              <div className="font-display font-extrabold text-2xl sm:text-4xl text-[#111111] mb-1">
                {metric.value}
              </div>
              <div className="font-display font-bold text-[11px] sm:text-xs uppercase tracking-wider text-[#111111] mb-1">
                {metric.label}
              </div>
              <p className="text-[11px] sm:text-xs text-[#52525B] leading-snug line-clamp-2 sm:line-clamp-none">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Single Purposeful Editorial Portrait + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 mb-10 sm:mb-14 items-stretch">
          <div className="about-editorial-item lg:col-span-4 flex justify-center lg:block">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-none aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[340px] rounded-2xl overflow-hidden border border-black/15 shadow-lg bg-[#141414]">
              <img
                src={portraitShirtSmile}
                alt="Najil Rahman P M — Kozhikode Full-Stack Web Developer"
                className="w-full h-full object-cover object-[50%_30%]"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 pt-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8]">
                  Kozhikode &bull; Kerala
                </div>
                <div className="font-display font-bold text-base">
                  {profileData.name}
                </div>
              </div>
            </div>
          </div>

          <div className="about-editorial-item lg:col-span-8 p-5 sm:p-7 lg:p-9 rounded-2xl bg-white/85 border border-black/10 shadow-xs flex flex-col justify-between gap-5 sm:gap-6">
            <div className="space-y-3.5 sm:space-y-4 text-xs sm:text-base text-[#27272A] leading-relaxed">
              <p>{profileData.bio[1]}</p>
              <p>{profileData.bio[2]}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-5 border-t border-black/10">
              <div className="p-4 rounded-xl bg-[#111111] text-white">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#D94E28] font-bold mb-1">
                  Current Role &bull; Jul. 2026 – Present
                </div>
                <div className="font-display font-bold text-sm text-white">
                  {profileData.title} @ {profileData.company}
                </div>
                <div className="text-xs text-[#A1A1AA] mt-1">
                  Leading 3–5 devs &bull; 7+ live platforms
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8F8F8] border border-black/10">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#2563EB] font-bold mb-1">
                  Education &bull; {profileData.education.period}
                </div>
                <div className="font-display font-bold text-sm text-[#111111]">
                  {profileData.education.degree} in {profileData.education.field}
                </div>
                <div className="text-xs text-[#52525B] mt-1">
                  {profileData.education.institution}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Engineering Pillars (Compact Horizontal Rows on Mobile, Grid on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="about-editorial-item p-4 sm:p-6 rounded-2xl bg-white/85 border border-black/10 hover:border-black/30 shadow-xs hover:shadow-md transition-all duration-300 flex items-start gap-3.5 md:block"
            >
              <div
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center md:mb-4 text-white shrink-0 shadow-xs"
                style={{ backgroundColor: pillar.accent }}
              >
                {pillar.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-xs sm:text-base tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#111111] mb-1.5 sm:mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
