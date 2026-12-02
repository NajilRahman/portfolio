import React, { useState } from 'react';
import { faqData } from '../../data/portfolioData';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 lg:py-28 bg-[#EFEFEF] text-[#111111] border-t border-black/15"
    >
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="section-boxed-title text-lg sm:text-2xl">FAQ &amp; GEO</h2>
          <SectionOrnament variant="dark" />
          <p className="text-[11px] sm:text-sm font-mono uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#52525B] mt-4">
            Kozhikode &bull; Kerala &bull; Full-Stack, VPS &amp; Search Engineering Answers
          </p>
        </div>

        <div className="space-y-3">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'bg-white border-black/25 shadow-sm'
                    : 'bg-white/75 border-black/10 hover:border-black/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-[#111111] leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-mono font-bold text-sm shrink-0 transition-colors ${
                      isOpen ? 'bg-[#D94E28] text-white' : 'bg-[#E5E5E7] text-[#111111]'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-3 sm:px-6 sm:pb-5 text-xs sm:text-sm text-[#3F3F46] leading-relaxed border-t border-black/8">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
