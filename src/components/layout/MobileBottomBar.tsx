import React from 'react';
import { soundFx } from '../../utils/soundEffects';

interface MobileBottomBarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const DockIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'hero':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
        </svg>
      );
    case 'journey':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
        </svg>
      );
    case 'about':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
        </svg>
      );
    case 'skills':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 3 21 8 12 13 3 8 12 3" />
          <polyline points="3 13 12 18 21 13" />
          <polyline points="3 17.5 12 22 21 17.5" />
        </svg>
      );
    case 'projects':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      );
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <polyline points="3 7 12 13 21 7" />
        </svg>
      );
  }
};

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
    <div className="fixed bottom-3 left-2.5 right-2.5 z-50 md:hidden flex justify-center pointer-events-none">
      <nav
        aria-label="Mobile Navigation"
        className="pointer-events-auto bg-[#121214]/92 backdrop-blur-xl border border-white/15 rounded-2xl px-1.5 py-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.5)] grid grid-cols-6 gap-0.5 w-full max-w-md"
      >
        {tabs.map((tab) => {
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabClick(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 px-0.5 rounded-xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-white/12 text-white'
                  : 'text-[#9CA3AF] hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <span className="absolute top-0.5 w-4 h-[2.5px] rounded-full bg-[#D94E28]" />
              )}
              <span className={isActive ? 'text-[#FF6B42]' : ''}>
                <DockIcon id={tab.id} />
              </span>
              <span className="text-[10px] font-sans font-semibold leading-tight tracking-normal">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
