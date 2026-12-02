import React, { useState } from 'react';
import { faqData } from '../../data/portfolioData';
import { SectionOrnament } from '../ui/ArchitecturalDivider';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#D7D7D7] text-[#111111] border-t border-[#000000]/15">
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10">
        <div className="text-center mb-14">
          <h2 className="section-boxed-title text-xl sm:text-2xl">FAQ &amp; GEO</h2>
          <SectionOrnament variant="dark" />
          <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-[#4A4A4A] mt-4">
            Kozhikode &bull; Kerala &bull; Full-Stack, VPS &amp; Search Engineering Answers
          </p>
        </div>

        <div className="space-y-3">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#E6E6E6] border-2 border-[#000000] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white transition-colors"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-[#000000]">
                    {item.question}
                  </span>
                  <span className="font-mono font-bold text-lg text-[#000000] shrink-0">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-2 text-xs sm:text-sm text-[#2A2A2A] leading-relaxed border-t border-[#000000]/15 bg-white">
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
