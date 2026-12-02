import React from 'react';

interface MonogramLogoProps {
  className?: string;
  size?: number;
}

export const MonogramLogo: React.FC<MonogramLogoProps> = ({ className = '', size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Najil Rahman Monogram"
  >
    <polygon
      points="24,3 43,14 43,34 24,45 5,34 5,14"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="miter"
    />
    <path
      d="M15 31V17L24 31V17"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <path
      d="M27 31V17H33C34.8 17 36 18.2 36 20C36 21.8 34.8 23 33 23H27M31.5 23L36 31"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

interface SectionOrnamentProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const SectionOrnament: React.FC<SectionOrnamentProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#000000';
  return (
    <div className={`flex items-center justify-center my-6 ${className}`} aria-hidden="true">
      <svg width="160" height="16" viewBox="0 0 160 16" fill="none">
        <line x1="0" y1="8" x2="58" y2="8" stroke={strokeColor} strokeWidth="2" />
        <polyline points="64,3 72,13 80,3 88,13 96,3" stroke={strokeColor} strokeWidth="2" fill="none" />
        <line x1="102" y1="8" x2="160" y2="8" stroke={strokeColor} strokeWidth="2" />
      </svg>
    </div>
  );
};
