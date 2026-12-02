import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profileData } from '../../data/portfolioData';
import { IconGithub, IconLinkedin, IconMail, IconPhone } from '../ui/MinimalIcons';
import { MonogramLogo } from '../ui/ArchitecturalDivider';

import portraitCasualHero from '../../assets/photos/portrait-casual-hero.jpg';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftColRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }
      );
      gsap.fromTo(
        portraitWrapRef.current,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.08, ease: 'power3.out' }
      );

      // Desktop-only Split Depth Parallax (prevents vertical overlap in mobile stacked layout)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.to(leftColRef.current, {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(portraitImgRef.current, {
          y: 36,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={heroRef} className="relative overflow-hidden">
      {/* SIGNATURE DIAGONAL SPLIT HERO (#D7D7D7 Left + #070707 Studio Backdrop Right) */}
      <div className="relative lg:min-h-screen bg-[#070707] lg:bg-[#D7D7D7] flex items-stretch">
        {/* Desktop Angled Studio-Black Right Panel */}
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[55%] bg-[#070707] hero-diagonal-black z-0 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-10 pt-16 pb-8 sm:pt-24 sm:pb-12 lg:pt-20 lg:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-6 items-center">
          {/* LEFT PANEL: Crisp Architectural Typography (Smooth Rounded Surfaces on Mobile) */}
          <div
            ref={leftColRef}
            className="lg:col-span-6 bg-[#F0F0F0] lg:bg-transparent rounded-2xl lg:rounded-none shadow-2xl lg:shadow-none p-5 sm:p-8 lg:p-0 order-2 lg:order-1"
          >
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-5">
              <span className="w-6 sm:w-8 h-[2px] rounded-full bg-[#D94E28] shrink-0" />
              <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#3F3F46]">
                Kozhikode &bull; Thiruvananthapuram &bull; Kerala
              </span>
            </div>

            <p className="font-display font-bold text-base sm:text-2xl lg:text-[28px] text-[#111111] mb-1 sm:mb-2">
              Hi, I am
            </p>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl xl:text-[62px] text-[#000000] tracking-tight leading-[1.06] mb-2 sm:mb-3">
              Najil Rahman
            </h1>

            <p className="font-display font-bold text-sm sm:text-lg lg:text-xl text-[#52525B] mb-3 sm:mb-4">
              {profileData.title} <span className="text-[#D94E28]">@ {profileData.company}</span>
            </p>

            <p className="text-xs sm:text-sm text-[#27272A] max-w-md leading-relaxed mb-5 sm:mb-7 font-medium">
              Full-stack architect building enterprise ERP &amp; payroll engines (150K+ users),
              20K+ Solar Expo QR event systems, Next.js &amp; React Native platforms, Ubuntu Linux
              VPS hosting, and Technical SEO, AEO &amp; GEO across Kozhikode &amp; Kerala.
            </p>

            {/* Tactile Smooth Social Tiles with True Brand Colors on Hover */}
            <div className="flex flex-wrap items-center gap-3 mb-6 sm:mb-8">
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email Najil Rahman"
                title={profileData.email}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white lg:bg-[#C8C8C8] text-[#111111] shadow-sm lg:shadow-[0_4px_10px_rgba(0,0,0,0.16)] hover:bg-[#EA4335] hover:text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <IconMail size={19} />
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Najil Rahman GitHub"
                title="GitHub"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white lg:bg-[#C8C8C8] text-[#111111] shadow-sm lg:shadow-[0_4px_10px_rgba(0,0,0,0.16)] hover:bg-[#181717] hover:text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <IconGithub size={19} />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Najil Rahman LinkedIn"
                title="LinkedIn"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white lg:bg-[#C8C8C8] text-[#111111] shadow-sm lg:shadow-[0_4px_10px_rgba(0,0,0,0.16)] hover:bg-[#0A66C2] hover:text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <IconLinkedin size={19} />
              </a>
              <a
                href={`tel:${profileData.phone}`}
                aria-label="Call Najil Rahman"
                title={profileData.phone}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white lg:bg-[#C8C8C8] text-[#111111] shadow-sm lg:shadow-[0_4px_10px_rgba(0,0,0,0.16)] hover:bg-[#16A34A] hover:text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <IconPhone size={19} />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={() => onNavigate('journey')}
                className="px-4 sm:px-6 py-3 rounded-xl bg-[#111111] text-white font-display font-bold text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] uppercase hover:bg-[#D94E28] transition-all duration-300 shadow-sm cursor-pointer text-center"
              >
                Explore Story
              </button>
              <a
                href="/NAJIL_RAHMAN_PM_2Page.pdf"
                target="_blank"
                rel="noreferrer"
                className="px-4 sm:px-5 py-3 rounded-xl border border-[#111111]/25 bg-white/80 lg:bg-transparent text-[#111111] font-display font-bold text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] uppercase hover:bg-[#111111] hover:text-white transition-all duration-300 text-center"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* RIGHT PANEL: Full Uncropped Portrait Seamlessly Blended into #070707 Studio Backdrop */}
          <div
            ref={portraitWrapRef}
            className="lg:col-span-6 flex flex-col items-center lg:items-end justify-end order-1 lg:order-2 relative lg:self-end"
          >
            <div className="w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[440px] xl:max-w-[475px]">
              <div className="relative aspect-[6/7] overflow-hidden bg-[#070707]">
                <img
                  ref={portraitImgRef}
                  src={portraitCasualHero}
                  alt="Najil Rahman P M — Senior Full-Stack Developer & IT Team Lead in Kozhikode, Kerala"
                  className="w-full h-full object-cover object-bottom"
                  loading="eager"
                />
                {/* Feather only the outermost top/side borders into #070707; keep bottom 100% solid */}
                <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#070707] to-transparent pointer-events-none" />
                <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#070707] to-transparent pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#070707] to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* EDITORIAL SPOTLIGHT BAND */}
      <div className="relative bg-[#161616] text-white py-10 sm:py-14 lg:py-16 border-y border-white/10 overflow-hidden">
        <div
          className="hidden md:flex absolute right-8 lg:right-16 top-1/2 -translate-y-1/2 opacity-[0.06] pointer-events-none select-none"
          aria-hidden="true"
        >
          <MonogramLogo size={260} className="text-white" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="font-mono text-xs tracking-[0.22em] uppercase text-[#D94E28] font-bold mb-3">
              00 &mdash; Production Scale Across Kerala
            </div>
            <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed mb-7">
              Leading engineering teams at <strong className="text-white">FlumenX</strong> while
              previously scaling statutory payroll for <strong className="text-white">150,000+ employees</strong>{' '}
              at Luvid Technologies. During the 3-day{' '}
              <strong className="text-white">Solar Expo (Masters Expo)</strong>, I ran on-site QR
              entry software operations and coordinated <strong className="text-white">15+ event staff</strong>{' '}
              to scan and manage <strong className="text-white">20,000+ attendees</strong>.
            </p>
            <button
              onClick={() => onNavigate('journey')}
              className="px-6 py-2.5 rounded-xl border border-white/25 bg-white/5 text-xs font-display font-bold tracking-[0.18em] uppercase text-white hover:bg-white hover:text-[#111111] transition-all duration-300 cursor-pointer"
            >
              Read The Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
