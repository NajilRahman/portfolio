import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { profileData } from '../../data/portfolioData';
import { IconGithub, IconLinkedin, IconMail, IconPhone } from '../ui/MinimalIcons';
import { MonogramLogo } from '../ui/ArchitecturalDivider';

import heroPortrait from '../../assets/hero-portrait.jpg';
import myImage from '../../assets/myimage.jpg.jpeg';
import contactHeadshot from '../../assets/contact-headshot.jpg';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const portraitFrames = [
  { src: heroPortrait, caption: 'IT Team Lead @ FlumenX' },
  { src: myImage, caption: 'Senior Full-Stack Developer' },
  { src: contactHeadshot, caption: 'Kozhikode • Kerala, India' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftColRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' }
      );
      gsap.fromTo(
        portraitRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, delay: 0.1, ease: 'power3.out' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const currentPortrait = portraitFrames[frameIdx];

  return (
    <section id="hero" ref={heroRef} className="relative overflow-hidden">
      {/* SIGNATURE DIAGONAL SPLIT HERO (#D7D7D7 Left + #000000 Right) */}
      <div className="relative min-h-[92vh] lg:min-h-screen bg-[#000000] lg:bg-[#D7D7D7] flex items-stretch">
        {/* Desktop Angled Obsidian Right Half */}
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[56%] bg-[#000000] hero-diagonal-black z-0 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-6 sm:px-10 pt-24 pb-12 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT PANEL: Light Silver-Grey Editorial Typography */}
          <div
            ref={leftColRef}
            className="lg:col-span-6 bg-[#D7D7D7] lg:bg-transparent p-7 sm:p-10 lg:p-0 rounded-2xl lg:rounded-none order-2 lg:order-1"
          >
            <p className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#4A4A4A] mb-5">
              Kozhikode (Calicut) &bull; Thiruvananthapuram &bull; Kerala, India
            </p>

            <p className="font-display font-bold text-xl sm:text-2xl lg:text-[28px] text-[#000000] mb-2">
              Hi, I am
            </p>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[62px] text-[#000000] tracking-tight leading-[1.06] mb-3">
              Najil Rahman
            </h1>

            <p className="font-display font-bold text-base sm:text-lg lg:text-xl text-[#6E6E6E] mb-4">
              {profileData.title} @ {profileData.company}
            </p>

            <p className="text-xs sm:text-sm text-[#333333] max-w-md leading-relaxed mb-8 font-medium">
              Full-Stack Web &amp; Mobile Engineer building enterprise ERP &amp; payroll engines
              (150K+ users), 20K+ Solar Expo QR event systems, Linux VPS infrastructure, and
              Technical SEO, AEO &amp; GEO platforms across Kozhikode &amp; Kerala.
            </p>

            {/* Tactile Raised Square Icon Tiles matching Reference Theme */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email Najil Rahman"
                title={profileData.email}
                className="w-11 h-11 rounded-[4px] bg-[#C4C4C4] text-[#000000] shadow-[0_4px_10px_rgba(0,0,0,0.18)] hover:bg-[#000000] hover:text-white flex items-center justify-center transition-all"
              >
                <IconMail size={20} />
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Najil Rahman GitHub"
                title="GitHub"
                className="w-11 h-11 rounded-[4px] bg-[#C4C4C4] text-[#000000] shadow-[0_4px_10px_rgba(0,0,0,0.18)] hover:bg-[#000000] hover:text-white flex items-center justify-center transition-all"
              >
                <IconGithub size={20} />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Najil Rahman LinkedIn"
                title="LinkedIn"
                className="w-11 h-11 rounded-[4px] bg-[#C4C4C4] text-[#000000] shadow-[0_4px_10px_rgba(0,0,0,0.18)] hover:bg-[#000000] hover:text-white flex items-center justify-center transition-all"
              >
                <IconLinkedin size={20} />
              </a>
              <a
                href={`tel:${profileData.phone}`}
                aria-label="Call Najil Rahman"
                title={profileData.phone}
                className="w-11 h-11 rounded-[4px] bg-[#C4C4C4] text-[#000000] shadow-[0_4px_10px_rgba(0,0,0,0.18)] hover:bg-[#000000] hover:text-white flex items-center justify-center transition-all"
              >
                <IconPhone size={20} />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('projects')}
                className="px-6 py-3 bg-[#000000] text-white font-display font-bold text-xs tracking-[0.18em] uppercase hover:bg-[#2B2B2B] transition-colors cursor-pointer"
              >
                Explore Portfolio
              </button>
              <a
                href="/NAJIL_RAHMAN_PM_2Page.pdf"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 border-2 border-[#000000] text-[#000000] font-display font-bold text-xs tracking-[0.18em] uppercase hover:bg-[#000000] hover:text-white transition-colors"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* RIGHT PANEL: High-Contrast Studio Portrait on Pitch Black */}
          <div
            ref={portraitRef}
            className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center order-1 lg:order-2 relative"
          >
            <div className="relative w-full max-w-[400px] xl:max-w-[440px]">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0A0A] border border-white/15 shadow-2xl">
                <img
                  src={currentPortrait.src}
                  alt={`Najil Rahman P M — ${currentPortrait.caption} — Senior Web Developer in Kozhikode, Kerala`}
                  className="w-full h-full object-cover object-top grayscale-[15%] contrast-[1.06] transition-all duration-500"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-5 left-5 right-16">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B5B5B5] mb-1">
                    {currentPortrait.caption}
                  </div>
                  <div className="font-display font-bold text-lg text-white">
                    {profileData.name}
                  </div>
                </div>

                {/* Bottom-Right Gallery Cycle Button */}
                <button
                  type="button"
                  onClick={() => setFrameIdx((prev) => (prev + 1) % portraitFrames.length)}
                  title="Switch portrait frame"
                  aria-label="Switch portrait frame"
                  className="absolute bottom-4 right-4 w-9 h-9 bg-[#1A1A1A]/90 border border-white/25 text-white hover:bg-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DARK ARCHITECTURAL MANIFESTO & SOLAR EXPO SPOTLIGHT BAND (#1D1D1D) */}
      <div className="relative bg-[#1D1D1D] text-white py-14 sm:py-16 border-y border-white/10 overflow-hidden">
        {/* Oversized Subtle Watermark Monogram on Right */}
        <div
          className="hidden md:flex absolute right-8 lg:right-16 top-1/2 -translate-y-1/2 opacity-[0.06] pointer-events-none select-none"
          aria-hidden="true"
        >
          <MonogramLogo size={280} className="text-white" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10">
          <div className="max-w-3xl">
            <h2 className="font-display font-bold text-lg sm:text-xl tracking-[0.22em] uppercase text-white mb-4">
              KOZHIKODE &bull; KERALA &bull; PRODUCTION SCALE ENGINEERING
            </h2>
            <p className="text-sm sm:text-base text-[#D4D4D4] leading-relaxed mb-7">
              From leading engineering teams at <strong className="text-white">FlumenX</strong> to
              scaling statutory payroll for <strong className="text-white">150,000+ employees</strong>{' '}
              at Luvid Technologies, I build systems built to survive real traffic. During the 3-day{' '}
              <strong className="text-white">Solar Expo (Masters Expo)</strong>, I ran on-site QR
              entry software operations and coordinated <strong className="text-white">15+ event staff</strong>{' '}
              to scan and manage <strong className="text-white">20,000+ attendees</strong> seamlessly.
            </p>
            <button
              onClick={() => onNavigate('about')}
              className="px-6 py-2 border-x-2 border-white text-xs font-display font-bold tracking-[0.2em] uppercase text-white hover:bg-white hover:text-[#000000] transition-colors cursor-pointer"
            >
              READ MORE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
