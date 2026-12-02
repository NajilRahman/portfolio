import React, { useEffect, useState } from 'react';
import { MonogramLogo } from '../ui/ArchitecturalDivider';
import { soundFx } from '../../utils/soundEffects';

interface HeaderNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    soundFx.playClick();
    onNavigate(sectionId);
  };

  const navItems = [
    { id: 'about', label: 'About me' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Portfolio' },
    { id: 'experience', label: 'Experience' },
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#000000]/95 backdrop-blur-md border-b border-white/15 py-3.5 shadow-xl'
          : 'bg-transparent py-5 lg:py-7'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Top-Left Monogram Mark */}
        <button
          onClick={() => handleNavClick('hero')}
          onMouseEnter={() => soundFx.playHover()}
          className="flex items-center gap-3 cursor-pointer group text-left"
          aria-label="Back to top — Najil Rahman"
        >
          <MonogramLogo
            size={38}
            className={`transition-colors ${
              isScrolled
                ? 'text-white group-hover:text-[#D7D7D7]'
                : 'text-white lg:text-[#000000] group-hover:opacity-75'
            }`}
          />
          {isScrolled && (
            <div className="hidden sm:block">
              <div className="font-display font-bold text-xs tracking-wider uppercase text-white">
                Najil Rahman
              </div>
              <div className="text-[10px] font-mono text-[#A3A3A3]">
                Kozhikode • FlumenX IT Lead
              </div>
            </div>
          )}
        </button>

        {/* Top-Right Navigation + White Pill CONTACT ME CTA */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => soundFx.playHover()}
                className={`text-sm font-semibold tracking-wide transition-all relative cursor-pointer ${
                  isActive ? 'text-white' : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-white" />
                )}
              </button>
            );
          })}

          <button
            onClick={() => handleNavClick('contact')}
            onMouseEnter={() => soundFx.playHover()}
            className="px-6 py-2.5 rounded-full bg-white text-[#000000] font-display font-bold text-xs tracking-wider uppercase hover:bg-[#D7D7D7] transition-colors cursor-pointer shadow-md"
          >
            CONTACT ME
          </button>
        </nav>

        {/* Mobile Quick Contact CTA */}
        <button
          onClick={() => handleNavClick('contact')}
          className="md:hidden px-4 py-2 rounded-full bg-white text-[#000000] font-display font-bold text-[11px] tracking-wider uppercase cursor-pointer"
        >
          Contact
        </button>
      </div>
    </header>
  );
};
