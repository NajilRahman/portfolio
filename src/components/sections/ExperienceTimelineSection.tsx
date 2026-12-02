import React from 'react';
import { experienceData } from '../../data/portfolioData';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

export const ExperienceTimelineSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-[#111111] text-white border-t border-white/10">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-10">
        {/* Boxed White Heading */}
        <div className="text-center mb-16">
          <h2 className="section-boxed-title-dark text-xl sm:text-2xl">EXPERIENCE</h2>
          <SectionOrnament variant="light" />
          <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#A3A3A3] mt-4">
            2024 – 2026 Career Milestones &bull; Kozhikode &amp; Thiruvananthapuram, Kerala
          </p>
        </div>

        {/* Clean High-Contrast Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-white/25 space-y-10">
          {experienceData.map((exp, idx) => (
            <article key={idx} className="relative group">
              {/* Square Architectural Timeline Node */}
              <div
                className={`absolute -left-[31px] sm:-left-[47px] top-6 w-3.5 h-3.5 border-2 transition-colors ${
                  exp.isCurrent
                    ? 'bg-white border-white'
                    : 'bg-[#111111] border-white/60 group-hover:bg-white'
                }`}
              />

              <div className="p-6 sm:p-8 bg-[#1B1B1B] border border-white/15 hover:border-white transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-4">
                    {exp.logoUrl ? (
                      <div className="w-12 h-12 bg-white p-2 flex items-center justify-center shrink-0">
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
                      <div className="w-12 h-12 bg-[#000000] border border-white/30 flex items-center justify-center font-display font-bold text-xs text-white shrink-0">
                        {exp.logoBadge || exp.company.slice(0, 2).toUpperCase()}
                      </div>
                    )}

                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#B5B5B5] mb-1">
                        {exp.period} &bull; {exp.location}
                      </div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                        {exp.role}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider font-bold w-fit ${
                      exp.isCurrent
                        ? 'bg-white text-[#000000]'
                        : 'bg-[#000000] text-white border border-white/25'
                    }`}
                  >
                    {exp.company}
                  </span>
                </div>

                <p className="text-sm text-[#D4D4D4] leading-relaxed mb-5">
                  {exp.summary}
                </p>

                <ul className="space-y-2 mb-6">
                  {exp.highlights.map((highlight, hIdx) => (
                    <li
                      key={hIdx}
                      className="text-xs sm:text-sm text-[#E5E5E5] flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="text-white font-bold mt-0.5">&mdash;</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {exp.skillsUsed.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 text-[11px] font-mono bg-[#111111] text-[#E5E5E5] border border-white/15"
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
