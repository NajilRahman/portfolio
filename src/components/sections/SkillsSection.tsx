import React, { useState } from 'react';
import { skillCategoriesData } from '../../data/portfolioData';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

const levelAccent: Record<string, string> = {
  Expert: 'text-[#D94E28]',
  Advanced: 'text-[#2563EB]',
  Proficient: 'text-[#16A34A]',
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategoriesData
      : skillCategoriesData.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 lg:py-28 bg-[#EFEFEF] text-[#111111] border-t border-black/15"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="section-boxed-title text-lg sm:text-2xl">SKILLS &amp; STACK</h2>
          <SectionOrnament variant="dark" />
          <p className="text-[11px] sm:text-sm font-mono uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#52525B] mt-4">
            Official Tools, Cloud Infrastructure, AI &amp; Search Engineering Stack
          </p>
        </div>

        {/* Architectural Horizontal-Swipeable (Mobile) / Centered (Desktop) Tabs */}
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center border-b border-black/15 mb-8 sm:mb-12 gap-1 sm:gap-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-2.5 text-xs font-display font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer border-b-2 -mb-[1px] whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'border-[#D94E28] text-[#111111]'
                : 'border-transparent text-[#71717A] hover:text-[#111111]'
            }`}
          >
            All
          </button>
          {skillCategoriesData.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2.5 text-xs font-display font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer border-b-2 -mb-[1px] whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'border-[#D94E28] text-[#111111]'
                  : 'border-transparent text-[#71717A] hover:text-[#111111]'
              }`}
            >
              {cat.title.split('&')[0].trim()}
            </button>
          ))}
        </div>

        {/* Full Official Brand Color Icon Grid (2-col compact on phones, 3-col on desktop) */}
        <div className="space-y-10 sm:space-y-14">
          {visibleCategories.map((category) => (
            <div key={category.id}>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2 mb-5 sm:mb-6 pb-2 border-b-2 border-[#111111]">
                <h3 className="font-display font-bold text-sm sm:text-base tracking-[0.16em] sm:tracking-[0.18em] uppercase text-[#111111]">
                  {category.title}
                </h3>
                <span className="text-[11px] sm:text-xs font-mono text-[#52525B]">{category.description}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                {category.items.map((skill, idx) => {
                  const iconSrc = skill.logoSlug
                    ? `https://cdn.simpleicons.org/${skill.logoSlug}`
                    : null;

                  return (
                    <div
                      key={idx}
                      className="group p-3 sm:p-5 bg-white border border-black/15 hover:border-[#111111] transition-colors flex flex-col justify-between min-w-0"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3 mb-2 sm:mb-3">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#F7F7F7] border border-black/10 flex items-center justify-center shrink-0 p-1.5 sm:p-2">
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
                              <span className="font-display font-bold text-[10px] sm:text-xs text-[#111111]">
                                {skill.name.slice(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <h4 className="font-display font-bold text-xs sm:text-base text-[#111111] leading-tight truncate">
                            {skill.name}
                          </h4>
                        </div>

                        <span
                          className={`text-[9px] sm:text-[10px] font-mono uppercase font-bold tracking-wider shrink-0 ${
                            levelAccent[skill.level] || 'text-[#52525B]'
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>

                      <p className="text-[11px] sm:text-xs text-[#3F3F46] leading-snug sm:leading-relaxed font-mono line-clamp-2 sm:line-clamp-none">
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
