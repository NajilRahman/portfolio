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
    { id: 'journey', label: 'Story' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Work' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="fixed bottom-2.5 left-2.5 right-2.5 z-50 md:hidden flex justify-center">
      <nav
        aria-label="Mobile Navigation"
        className="bg-[#111111]/95 backdrop-blur-md border border-white/20 p-1 shadow-2xl grid grid-cols-6 gap-0.5 w-full max-w-md"
      >
        {tabs.map((tab) => {
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`py-2 px-1 text-[9px] xs:text-[10px] font-display font-bold uppercase tracking-wider transition-colors cursor-pointer truncate ${
                isActive ? 'bg-[#D94E28] text-white' : 'text-[#A1A1AA] hover:text-white'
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
