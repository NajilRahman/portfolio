import React from 'react';
import { soundFx } from '../../utils/soundEffects';

interface MobileBottomBarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ activeSection, onNavigate }) => {
  const handleTabClick = (sectionId: string) => {
    soundFx.playClick();
    onNavigate(sectionId);
  };

  const tabs = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Work' },
    { id: 'experience', label: 'Roles' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="fixed bottom-3 left-3 right-3 z-50 md:hidden flex justify-center">
      <nav
        aria-label="Mobile Navigation"
        className="bg-[#000000]/95 backdrop-blur-md border border-white/20 px-2 py-1.5 shadow-2xl flex items-center justify-around w-full max-w-md"
      >
        {tabs.map((tab) => {
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`py-2 px-2.5 text-[10px] font-display font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                isActive ? 'bg-white text-[#000000]' : 'text-[#B5B5B5] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
