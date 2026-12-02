import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experienceData } from '../../data/portfolioData';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceTimelineSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        '.exp-timeline-card',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-16 sm:py-24 lg:py-28 bg-[#0D0D0D] text-white border-t border-white/10"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="section-boxed-title-dark text-lg sm:text-2xl">EXPERIENCE</h2>
          <SectionOrnament variant="light" />
          <p className="text-[11px] sm:text-sm font-mono uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#A1A1AA] mt-4">
            2024 – 2026 Career Milestones &bull; Kozhikode &amp; Thiruvananthapuram, Kerala
          </p>
        </div>

        <div className="relative pl-5 sm:pl-11 space-y-6 sm:space-y-10">
          <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-white/15" />
          <div
            ref={progressLineRef}
            className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#D94E28]"
          />

          {experienceData.map((exp, idx) => (
            <article key={idx} className="exp-timeline-card relative group">
              <div
                className={`absolute -left-[27px] sm:-left-[51px] top-6 sm:top-7 w-4 h-4 border-2 transition-colors ${
                  exp.isCurrent
                    ? 'bg-[#D94E28] border-white'
                    : 'bg-[#0D0D0D] border-white/60 group-hover:bg-white'
                }`}
              />

              <div className="p-4 sm:p-8 bg-[#161616] border border-white/15 hover:border-white/50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-5">
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    {exp.logoUrl ? (
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white p-1.5 sm:p-2 flex items-center justify-center shrink-0">
                        <img
                          src={exp.logoUrl}
                          alt={exp.company}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#1F1F1F] border border-white/25 flex items-center justify-center font-display font-bold text-xs text-white shrink-0">
                        {exp.logoBadge || exp.company.slice(0, 2).toUpperCase()}
                      </div>
                    )}

                    <div>
                      <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#D4D4D8] mb-1">
                        {exp.period} &bull; {exp.location}
                      </div>
                      <h3 className="font-display font-bold text-lg sm:text-2xl text-white leading-snug">
                        {exp.role}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-wider font-bold w-fit ${
                      exp.isCurrent
                        ? 'bg-[#D94E28] text-white'
                        : 'bg-[#0D0D0D] text-white border border-white/25'
                    }`}
                  >
                    {exp.company}
                  </span>
                </div>

                <p className="text-sm text-[#D4D4D8] leading-relaxed mb-5">{exp.summary}</p>

                <ul className="space-y-2 mb-6">
                  {exp.highlights.map((highlight, hIdx) => (
                    <li
                      key={hIdx}
                      className="text-xs sm:text-sm text-[#E4E4E7] flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="text-[#D94E28] font-bold mt-0.5">&mdash;</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {exp.skillsUsed.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 text-[11px] font-mono bg-[#0D0D0D] text-[#E4E4E7] border border-white/15"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
