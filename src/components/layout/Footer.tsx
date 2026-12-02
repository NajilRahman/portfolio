import React from 'react';
import { profileData } from '../../data/portfolioData';
import { IconGithub, IconLinkedin, IconMail, IconPhone } from '../ui/MinimalIcons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-10 pb-24 md:py-12 bg-[#111111] text-white border-t border-white/10">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-center text-center gap-5 sm:gap-6">
        <button
          onClick={scrollToTop}
          className="group flex flex-col items-center gap-2 text-xs font-display font-bold tracking-[0.25em] uppercase text-white hover:text-[#D94E28] transition-colors cursor-pointer"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="group-hover:-translate-y-1 transition-transform"
          >
            <polyline points="17 11 12 6 7 11" />
            <polyline points="17 18 12 13 7 18" />
          </svg>
          <span>BACK TO TOP</span>
        </button>

        <div className="flex items-center gap-3.5">
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email"
            className="w-10 h-10 rounded-xl border border-white/20 flex items-center justify-center text-white hover:bg-[#EA4335] hover:border-[#EA4335] transition-colors"
          >
            <IconMail size={16} />
          </a>
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-xl border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
          >
            <IconGithub size={16} />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-xl border border-white/20 flex items-center justify-center text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-colors"
          >
            <IconLinkedin size={16} />
          </a>
          <a
            href={`tel:${profileData.phone}`}
            aria-label="Phone"
            className="w-10 h-10 rounded-xl border border-white/20 flex items-center justify-center text-white hover:bg-[#16A34A] hover:border-[#16A34A] transition-colors"
          >
            <IconPhone size={16} />
          </a>
        </div>

        <p className="text-xs font-mono text-[#A1A1AA]">
          &copy;{new Date().getFullYear()} {profileData.name} &bull; Senior Full-Stack Developer in
          Kozhikode, Kerala, India &bull; IT Team Lead @ FlumenX
        </p>
      </div>
    </footer>
  );
};
