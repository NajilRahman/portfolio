import React from 'react';
import { skillCategoriesData } from '../../data/portfolioData';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-28 bg-[#D7D7D7] text-[#111111] border-t border-[#000000]/15">
      <div className="max-w-[1140px] mx-auto px-6 sm:px-10">
        {/* Boxed Header */}
        <div className="text-center mb-16">
          <h2 className="section-boxed-title text-xl sm:text-2xl">SKILLS</h2>
          <SectionOrnament variant="dark" />
          <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#4A4A4A] mt-4">
            Production Full-Stack, Cloud Infrastructure &amp; Search Engineering Stack
          </p>
        </div>

        {/* Clean Monochrome Architectural Skill Categories */}
        <div className="space-y-14">
          {skillCategoriesData.map((category) => (
            <div key={category.id}>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6 pb-2 border-b-2 border-[#000000]">
                <h3 className="font-display font-bold text-sm sm:text-base tracking-[0.2em] uppercase text-[#000000]">
                  {category.title}
                </h3>
                <span className="text-xs font-mono text-[#525252]">
                  {category.description}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((skill, idx) => {
                  const iconSrc = skill.logoSlug
                    ? `https://cdn.simpleicons.org/${skill.logoSlug}/111111`
                    : null;

                  return (
                    <div
                      key={idx}
                      className="group p-5 bg-[#E6E6E6] border border-[#000000]/20 hover:border-[#000000] hover:bg-white transition-all flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white border border-[#000000]/20 flex items-center justify-center shrink-0 p-2 group-hover:border-[#000000]">
                            {iconSrc ? (
                              <img
                                src={iconSrc}
                                alt={skill.name}
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                }}
                              />
                            ) : (
                              <span className="font-display font-bold text-xs text-[#000000]">
                                {skill.name.slice(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <h4 className="font-display font-bold text-sm sm:text-base text-[#000000]">
                            {skill.name}
                          </h4>
                        </div>

                        <span className="px-2 py-0.5 text-[10px] font-mono uppercase font-bold bg-[#000000] text-white shrink-0">
                          {skill.level}
                        </span>
                      </div>

                      <p className="text-xs text-[#3D3D3D] leading-relaxed font-mono">
                        {skill.usage}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
