import React, { useState } from 'react';
import { skillCategoriesData } from '../../data/portfolioData';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

const levelAccent: Record<string, string> = {
  Expert: 'text-[#D94E28]',
  Advanced: 'text-[#2563EB]',
  Proficient: 'text-[#16A34A]',
};

const levelDot: Record<string, string> = {
  Expert: '#D94E28',
  Advanced: '#2563EB',
  Proficient: '#16A34A',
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
      className="py-16 sm:py-24 lg:py-28 bg-[#EFEFEF] text-[#111111] border-t border-black/10"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="section-boxed-title text-lg sm:text-2xl">SKILLS &amp; STACK</h2>
          <SectionOrnament variant="dark" />
          <p className="text-[11px] sm:text-sm font-mono uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#52525B] mt-4">
            Official Tools, Cloud Infrastructure, AI &amp; Search Engineering Stack
          </p>
        </div>

        {/* Smooth Horizontal-Swipeable (Mobile) / Centered (Desktop) Category Filter */}
        <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center pb-2 mb-8 sm:mb-12 gap-2 sm:gap-2.5 -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-[0.12em] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[#111111] text-white shadow-sm'
                : 'bg-white text-[#52525B] border border-black/10 hover:border-black/30 hover:text-[#111111]'
            }`}
          >
            All
          </button>
          {skillCategoriesData.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-[0.12em] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-[#111111] text-white shadow-sm'
                  : 'bg-white text-[#52525B] border border-black/10 hover:border-black/30 hover:text-[#111111]'
              }`}
            >
              {cat.title.split('&')[0].trim()}
            </button>
          ))}
        </div>

        <div className="space-y-6 sm:space-y-12">
          {visibleCategories.map((category) => (
            <div key={category.id}>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2 mb-4 sm:mb-6 pb-2 border-b border-black/15">
                <h3 className="font-display font-bold text-xs sm:text-base tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#111111]">
                  {category.title}
                </h3>
                <span className="text-[11px] sm:text-xs font-mono text-[#52525B]">
                  {category.description}
                </span>
              </div>

              {/* MOBILE COMPACT WRAP CARDS (< 640px): Zero text truncation & fast scan */}
              <div className="sm:hidden p-3.5 rounded-2xl bg-white/90 border border-black/10 shadow-xs">
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill, idx) => {
                    const iconSrc = skill.logoSlug
                      ? `https://cdn.simpleicons.org/${skill.logoSlug}`
                      : null;

                    return (
                      <div
                        key={idx}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F6F6F7] border border-black/8"
                      >
                        {iconSrc ? (
                          <img
                            src={iconSrc}
                            alt={skill.name}
                            className="w-4 h-4 object-contain shrink-0"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <span className="font-display font-bold text-[10px] text-[#111111]">
                            {skill.name.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                        <span className="font-display font-semibold text-xs text-[#111111]">
                          {skill.name}
                        </span>
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: levelDot[skill.level] || '#71717A' }}
                          title={skill.level}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* TABLET & DESKTOP DETAILED CARDS (>= 640px) */}
              <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((skill, idx) => {
                  const iconSrc = skill.logoSlug
                    ? `https://cdn.simpleicons.org/${skill.logoSlug}`
                    : null;

                  return (
                    <div
                      key={idx}
                      className="group p-5 rounded-2xl bg-white border border-black/10 hover:border-black/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between min-w-0"
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-[#F5F5F6] border border-black/8 flex items-center justify-center shrink-0 p-2">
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
                              <span className="font-display font-bold text-xs text-[#111111]">
                                {skill.name.slice(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <h4 className="font-display font-bold text-sm sm:text-base text-[#111111] leading-snug">
                            {skill.name}
                          </h4>
                        </div>

                        <span
                          className={`text-[10px] font-mono uppercase font-bold tracking-wider shrink-0 ${
                            levelAccent[skill.level] || 'text-[#52525B]'
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>

                      <p className="text-xs text-[#3F3F46] leading-relaxed font-mono">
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
