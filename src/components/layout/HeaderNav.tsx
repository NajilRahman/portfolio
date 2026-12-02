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
    { id: 'journey', label: 'Story' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Portfolio' },
    { id: 'experience', label: 'Experience' },
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
        ? 'bg-[#111111]/95 backdrop-blur-md border-b border-white/10 py-3 lg:py-3.5 shadow-lg'
        : 'bg-transparent py-4 sm:py-5 lg:py-7'
        }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        {/* Top-Left Monogram Mark */}
        <button
          onClick={() => handleNavClick('hero')}
          onMouseEnter={() => soundFx.playHover()}
          className="flex items-center gap-3 cursor-pointer group text-left"
          aria-label="Back to top — Najil Rahman"
        >
          <MonogramLogo
            size={38}
            className={`transition-colors ${isScrolled
              ? 'text-white group-hover:text-[#D94E28]'
              : 'text-white lg:text-[#111111] group-hover:text-[#D94E28]'
              }`}
          />
          {isScrolled && (
            <div className="hidden sm:block">
              <div className="font-display font-bold text-xs tracking-wider uppercase text-white">
                Najil Rahman
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#A3A3A3]">
                Kozhikode &bull; FlumenX IT Lead
              </div>
            </div>
          )}
        </button>

        {/* Top-Right Navigation + Crisp Contact CTA */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => soundFx.playHover()}
                className={`text-sm font-semibold tracking-wide transition-all relative cursor-pointer ${isActive ? 'text-white' : 'text-white/75 hover:text-white'
                  }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#D94E28]" />
                )}
              </button>
            );
          })}

          <button
            onClick={() => handleNavClick('contact')}
            onMouseEnter={() => soundFx.playHover()}
            className="px-5 py-2.5 rounded-xl bg-white text-[#111111] font-display font-bold text-xs tracking-wider uppercase hover:bg-[#D94E28] hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
          >
            CONTACT ME
          </button>
        </nav>

        {/* Mobile Quick Contact CTA */}
        <button
          onClick={() => handleNavClick('contact')}
          className="md:hidden px-4 py-2 rounded-xl bg-white text-[#111111] font-display font-bold text-[11px] tracking-wider uppercase shadow-sm cursor-pointer"
        >
          Contact
        </button>
      </div>
    </header>
  );
};
