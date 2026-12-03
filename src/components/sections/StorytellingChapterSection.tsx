import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';

import expoAwardPortrait from '../../assets/photos/expo-award-portrait.jpg';

gsap.registerPlugin(ScrollTrigger);

interface StoryChapter {
  id: string;
  number: string;
  period: string;
  label: string;
  shortLabel: string;
  title: string;
  location: string;
  narrative: string;
  metricValue: string;
  metricLabel: string;
  accent: string;
  primaryVisual: string;
  overlayVisual: string;
  overlayOrientation?: 'landscape' | 'portrait';
  caption: string;
  tags: string[];
}

const chapters: StoryChapter[] = [
  {
    id: 'ch-1',
    number: '01',
    period: 'May 2024 – Dec. 2024',
    label: 'ORIGINS & FULL-STACK CRAFT',
    shortLabel: 'Origins',
    title: 'From Kozhikode Foundations to Shipping Production Web Apps',
    location: 'University of Calicut • Track Pi • Luminar Technolab',
    narrative:
      'Started with a B.Sc. in Computer Science in Calicut and jumped directly into production engineering—building Track Pi’s in-house platform and RBAC admin console while optimizing MERN APIs and MongoDB/MySQL query performance.',
    metricValue: '2 Internships',
    metricLabel: 'MERN & RBAC Admin Systems Delivered',
    accent: '#0284C7',
    primaryVisual: '/images/sso_gateway.png',
    overlayVisual: '/images/welgate_commerce.jpg',
    caption: 'RBAC Dashboards, REST APIs & Auth Flows',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'JWT Auth'],
  },
  {
    id: 'ch-2',
    number: '02',
    period: 'Jan. 2025 – Jun. 2026',
    label: 'HIGH-THROUGHPUT SYSTEMS @ LUVID',
    shortLabel: 'Luvid 150K+',
    title: 'Scaling Payroll for 150,000+ Employees & Zero-Trust Security',
    location: 'Luvid Technologies • Kozhikode, Kerala',
    narrative:
      'Built modular ERP/CRM core engines (cutting duplicate code by 40%), implemented biometric WebAuthn passkeys and JWT SSO Handoff gateways, and scaled statutory PF/ESI/OT payroll computation across 150,000+ employees (+65% throughput) with 90%+ Jest coverage.',
    metricValue: '150,000+',
    metricLabel: 'Monthly Employee Payroll Records Scaled',
    accent: '#2563EB',
    primaryVisual: '/images/worksphere.png',
    overlayVisual: '/images/sso_gateway.png',
    caption: 'WorkSphere Payroll & Zero-Trust SSO Gateway',
    tags: ['TypeScript', 'CPU Clustering', 'Redis Cache', 'WebAuthn', 'RBAC/ABAC', 'Jest'],
  },
  {
    id: 'ch-3',
    number: '03',
    period: 'Jul. 2026 – Present',
    label: 'TEAM LEAD & 20K+ SOLAR EXPO FIELD OPS',
    shortLabel: 'Expo 20K+',
    title: 'Directing FlumenX Engineering & 3-Day Live Expo Operations',
    location: 'FlumenX • Thiruvananthapuram & On-Site Field Ops',
    narrative:
      'Stepped up as IT Team Lead & Senior Web Developer leading a 3–5 member engineering team across 7+ live platforms. Built the Masters & Solar Expo QR registration platform in Next.js + MERN + Socket.IO and stayed on-site all 3 days coordinating 15+ entry staff to scan 20,000+ attendees.',
    metricValue: '20,000+',
    metricLabel: 'Attendees Scanned • 3 Days • 15+ Entry Staff',
    accent: '#16A34A',
    primaryVisual: '/images/masters_expo.png',
    overlayVisual: expoAwardPortrait,
    overlayOrientation: 'portrait',
    caption: 'Masters Kerala RE 2.0 Expo 2026 — Command & Recognition',
    tags: ['Next.js 14', 'MERN Stack', 'Socket.IO', 'QR Check-In', 'Team Leadership'],
  },
  {
    id: 'ch-4',
    number: '04',
    period: 'Current Architecture',
    label: 'ERP, MOBILE, AI, VPS & SEO / AEO / GEO',
    shortLabel: 'ERP & VPS',
    title: 'Enterprise Double-Entry ERPs, Linux VPS & Kerala Search Growth',
    location: 'Kozhikode • Thiruvananthapuram • India',
    narrative:
      'Architecting FlumenX Employee Portal (double-entry accounting & geofenced GPS tracking), FLOXA Universe (Next.js 16 + React Native Expo + Google Gemini AI + WebRTC + Razorpay), Susrutha Healthcare CMS, Ubuntu Linux VPS hosting (Nginx/PM2/SSL), and Technical SEO, AEO & GEO.',
    metricValue: '7+ Live Apps',
    metricLabel: 'Production Web, Mobile, AI & VPS Systems',
    accent: '#D94E28',
    primaryVisual: '/images/employee_portal.jpg',
    overlayVisual: '/images/susrutha.png',
    caption: 'Double-Entry ERP, Mobile & Healthcare CMS',
    tags: ['React Native Expo', 'Gemini AI', 'Linux VPS', 'Nginx & PM2', 'SEO / AEO / GEO'],
  },
];

export const StorytellingChapterSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const desktopGridRef = useRef<HTMLDivElement>(null);
  const parallaxPrimaryRef = useRef<HTMLDivElement>(null);
  const parallaxOverlayRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const blocks = gsap.utils.toArray<HTMLElement>('.story-desktop-card');

        blocks.forEach((block, index) => {
          ScrollTrigger.create({
            trigger: block,
            start: 'top 56%',
            end: 'bottom 44%',
            invalidateOnRefresh: true,
            onEnter: () => setActiveIndex(index),
            onEnterBack: () => setActiveIndex(index),
            onToggle: (self) => {
              if (self.isActive) {
                setActiveIndex(index);
              }
            },
          });

          gsap.fromTo(
            block,
            { y: 18 },
            {
              y: 0,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: block,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });

        if (desktopGridRef.current && parallaxPrimaryRef.current) {
          gsap.fromTo(
            parallaxPrimaryRef.current,
            { y: 10 },
            {
              y: -12,
              ease: 'none',
              scrollTrigger: {
                trigger: desktopGridRef.current,
                start: 'top 75%',
                end: 'bottom bottom',
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (desktopGridRef.current && parallaxOverlayRef.current) {
          gsap.fromTo(
            parallaxOverlayRef.current,
            { y: 20 },
            {
              y: -22,
              ease: 'none',
              scrollTrigger: {
                trigger: desktopGridRef.current,
                start: 'top 75%',
                end: 'bottom bottom',
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  const current = chapters[activeIndex];

  const scrollToChapter = (id: string, idx: number) => {
    setActiveIndex(idx);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 112;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-14 sm:py-20 lg:py-28 bg-[#0D0D0D] text-white bg-architectural-grid-dark border-b border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 lg:mb-14 pb-5 border-b border-white/10">
          <div>
            <div className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#D94E28] font-bold mb-2">
              01 &mdash; Engineering Narrative
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              The Engineering Journey
            </h2>
          </div>

          {/* Crisp Desktop Index Stepper */}
          <div className="hidden lg:flex items-center gap-1 rounded-xl border border-white/15 bg-[#141414] p-1.5 shrink-0">
            {chapters.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToChapter(ch.id, idx)}
                className={`px-3.5 py-2 rounded-lg font-mono text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeIndex === idx
                    ? 'bg-white text-[#111111] shadow-sm'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                }`}
              >
                {ch.number}
              </button>
            ))}
          </div>
        </div>

        {/* ================================================================ */}
        {/* MOBILE & TABLET INTERACTIVE CHAPTER STAGE (< 1024px)            */}
        {/* Compact single-screen interactive deck — zero endless scrolling  */}
        {/* ================================================================ */}
        <div className="lg:hidden space-y-4">
          {/* 4-Chapter Touch Selector */}
          <div className="grid grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-[#151515] border border-white/10">
            {chapters.map((ch, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`py-2 px-1 rounded-xl text-center transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#222226] text-white shadow-sm'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                  style={{
                    borderBottom: isActive ? `2px solid ${ch.accent}` : '2px solid transparent',
                  }}
                >
                  <div
                    className="font-mono text-[10px] font-bold"
                    style={{ color: isActive ? ch.accent : undefined }}
                  >
                    {ch.number}
                  </div>
                  <div className="font-display font-semibold text-[10px] truncate mt-0.5">
                    {ch.shortLabel}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Focused Active Chapter Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#151515] border border-white/12 p-4 sm:p-6 shadow-xl overflow-hidden"
            >
              {/* Chapter Visual */}
              {current.overlayOrientation === 'portrait' ? (
                <div className="mb-4 grid grid-cols-2 gap-2.5">
                  <div className="aspect-[4/5] rounded-xl border border-white/12 overflow-hidden bg-[#090A0F]">
                    <img
                      src={current.primaryVisual}
                      alt={current.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="aspect-[4/5] rounded-xl border border-white/20 overflow-hidden bg-[#0D0D0D]">
                    <img
                      src={current.overlayVisual}
                      alt={current.caption}
                      className="w-full h-full object-cover object-[50%_20%]"
                    />
                  </div>
                </div>
              ) : (
                <div className="relative mb-4 aspect-[16/9] rounded-xl border border-white/12 overflow-hidden bg-[#090A0F]">
                  <img
                    src={current.primaryVisual}
                    alt={current.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515]/85 via-transparent to-transparent" />
                  <span
                    className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold text-white shadow-sm"
                    style={{ backgroundColor: current.accent }}
                  >
                    {current.metricValue}
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                  style={{ color: current.accent }}
                >
                  {current.number} / {current.label}
                </span>
                <span className="font-mono text-[11px] text-[#A1A1AA]">{current.period}</span>
              </div>

              <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-1 leading-snug">
                {current.title}
              </h3>
              <div className="font-mono text-[11px] text-[#9CA3AF] mb-3">{current.location}</div>

              <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed mb-4">
                {current.narrative}
              </p>

              {/* Smooth Metric Strip */}
              <div className="p-3 rounded-xl bg-[#0D0D0D] border border-white/10 flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <span className="font-display font-extrabold text-xl text-white">
                  {current.metricValue}
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] text-[#A1A1AA]">
                  {current.metricLabel}
                </span>
              </div>

              {/* Compact Tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-[#0D0D0D] text-[#E4E4E7] border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Prev / Next Navigation Footer */}
              <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev === 0 ? chapters.length - 1 : prev - 1))
                  }
                  className="px-3.5 py-2 rounded-xl bg-[#0D0D0D] border border-white/15 text-xs font-display font-bold text-white hover:border-white/40 transition-colors cursor-pointer"
                >
                  &larr; Prev
                </button>

                <div className="flex items-center gap-1.5">
                  {chapters.map((ch, idx) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Jump to chapter ${ch.number}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex ? 'w-6 bg-[#D94E28]' : 'w-2 bg-white/25'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev === chapters.length - 1 ? 0 : prev + 1))
                  }
                  className="px-3.5 py-2 rounded-xl bg-white text-[#111111] text-xs font-display font-bold hover:bg-[#D94E28] hover:text-white transition-colors cursor-pointer"
                >
                  Next &rarr;
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ================================================================ */}
        {/* DESKTOP STICKY DUAL-PANE STORYTELLING GRID (>= 1024px)          */}
        {/* ================================================================ */}
        <div
          ref={desktopGridRef}
          className="hidden lg:grid grid-cols-12 gap-12 items-start"
        >
          {/* LEFT CHAPTERS */}
          <div className="col-span-6 space-y-14">
            {chapters.map((ch, idx) => {
              const isActive = activeIndex === idx;
              return (
                <article
                  id={ch.id}
                  key={ch.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`story-desktop-card rounded-2xl p-8 border transition-all duration-300 ${
                    isActive
                      ? 'bg-[#171717] border-white/25 shadow-xl'
                      : 'bg-[#121212] border-white/10 opacity-85 hover:opacity-100'
                  }`}
                  style={{
                    borderLeftWidth: '4px',
                    borderLeftColor: isActive ? ch.accent : 'rgba(255,255,255,0.16)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]"
                      style={{ color: ch.accent }}
                    >
                      {ch.number} / {ch.label}
                    </span>
                    <span className="font-mono text-xs text-[#A1A1AA]">{ch.period}</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-white mb-2 leading-snug">
                    {ch.title}
                  </h3>
                  <div className="font-mono text-xs text-[#9CA3AF] mb-4">{ch.location}</div>

                  <p className="text-sm text-[#D4D4D8] leading-relaxed mb-5">{ch.narrative}</p>

                  {/* Smooth Metric Strip */}
                  <div className="py-3 px-4 rounded-xl bg-[#0D0D0D] border border-white/10 flex items-baseline justify-between gap-4 mb-5">
                    <span className="font-display font-extrabold text-2xl text-white">
                      {ch.metricValue}
                    </span>
                    <span className="font-mono text-[11px] text-[#A1A1AA] text-right">
                      {ch.metricLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {ch.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#0D0D0D] text-[#E4E4E7] border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* RIGHT STICKY PARALLAX VISUAL STAGE */}
          <div className="col-span-6 sticky top-24 self-start pb-8">
            <div ref={parallaxPrimaryRef} className="relative pt-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 14, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.985 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/15 bg-[#141414] shadow-2xl">
                    <img
                      src={current.primaryVisual}
                      alt={current.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent opacity-85" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
                      <span className="px-3 py-1 rounded-lg bg-[#0D0D0D]/90 border border-white/20 text-white font-bold">
                        CHAPTER {current.number} / 04
                      </span>
                      <span
                        className="px-3 py-1 rounded-lg text-white font-bold shadow-sm"
                        style={{ backgroundColor: current.accent }}
                      >
                        {current.metricValue}
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-52">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA] mb-1">
                        {current.period}
                      </div>
                      <div className="font-display font-bold text-lg text-white leading-snug">
                        {current.caption}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Secondary Parallax Frame */}
              <div
                ref={parallaxOverlayRef}
                className={`absolute -bottom-6 right-3 z-10 rounded-2xl overflow-hidden border-2 border-white/25 bg-[#0D0D0D] shadow-2xl ${
                  current.overlayOrientation === 'portrait'
                    ? 'w-44 aspect-[4/5]'
                    : 'w-52 aspect-[4/3]'
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${current.id}-overlay`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-full"
                  >
                    <img
                      src={current.overlayVisual}
                      alt={current.caption}
                      className={`w-full h-full object-cover ${
                        current.overlayOrientation === 'portrait' ? 'object-[50%_20%]' : 'object-top'
                      }`}
                    />
                    {current.overlayOrientation === 'portrait' && (
                      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0D0D0D]/80 via-[#0D0D0D]/25 to-transparent pointer-events-none" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Structured Chapter Rail & Progress Below Sticky Visual */}
            <div className="mt-10 p-4 rounded-2xl bg-[#141414] border border-white/12">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#A1A1AA] mb-3">
                <span>Active Milestone: {current.label}</span>
                <span className="text-white font-bold">0{activeIndex + 1} / 04</span>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {chapters.map((ch, idx) => {
                  const isActive = idx === activeIndex;
                  const isCompleted = idx <= activeIndex;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => scrollToChapter(ch.id, idx)}
                      className="text-left group cursor-pointer"
                    >
                      <div
                        className="h-1.5 rounded-full w-full mb-2 transition-colors"
                        style={{
                          backgroundColor: isCompleted ? current.accent : 'rgba(255,255,255,0.12)',
                        }}
                      />
                      <div
                        className={`font-mono text-[10px] truncate transition-colors ${isActive ? 'text-white font-bold' : 'text-[#71717A] group-hover:text-white'
                          }`}
                      >
                        {ch.number} {ch.shortLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
