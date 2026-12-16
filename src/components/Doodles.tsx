import React from 'react';

interface IconProps {
  className?: string;
}

export const CuteHeart: React.FC<IconProps & { fill?: string }> = ({
  className = 'w-6 h-6',
  fill = '#C9955C',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 31.5C18 31.5 4.5 22.8 4.5 12.8C4.5 8.1 8.2 4.5 12.6 4.5C15.3 4.5 17.1 5.9 18 7.5C18.9 5.9 20.7 4.5 23.4 4.5C27.8 4.5 31.5 8.1 31.5 12.8C31.5 22.8 18 31.5 18 31.5Z"
      fill={fill}
      stroke="#795D4B"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.5 10.5C9.5 11.5 9.2 13 9.5 14.3"
      stroke="#FFFAF2"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const CuteSparkle: React.FC<IconProps & { fill?: string }> = ({
  className = 'w-6 h-6',
  fill = '#E8C98D',
}) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 3L21.4 14.6L33 18L21.4 21.4L18 33L14.6 21.4L3 18L14.6 14.6L18 3Z"
      fill={fill}
      stroke="#795D4B"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const CuteCherry: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M25 10C21 15 16 21 15 28M25 10C28 16 32 22 33 28"
      stroke="#795D4B"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M24 10C26.5 6 33 5.5 35.5 8.5C32.5 11.5 27.5 12 24 10Z"
      fill="#A9B59A"
      stroke="#795D4B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="15" cy="33" r="7.5" fill="#C9955C" stroke="#795D4B" strokeWidth="2.4" />
    <circle cx="32.5" cy="34" r="7.5" fill="#C9955C" stroke="#795D4B" strokeWidth="2.4" />
    <path d="M12 30.5C12.8 29.3 14.2 28.8 15.5 29" stroke="#FFFAF2" strokeWidth="2" strokeLinecap="round" />
    <path d="M29.5 31.5C30.3 30.3 31.7 29.8 33 30" stroke="#FFFAF2" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const CuteStrawberry: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 17C14 12.5 18.5 11 24 11C29.5 11 34 12.5 34 17C34 26 28.5 38 24 39.5C19.5 38 14 26 14 17Z"
      fill="#C9955C"
      stroke="#795D4B"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M17 12C19 8.5 22 9 24 11C26 9 29 8.5 31 12C28 14 26 13.5 24 12.5C22 13.5 20 14 17 12Z"
      fill="#A9B59A"
      stroke="#795D4B"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="21" r="1.3" fill="#FFF5E8" />
    <circle cx="27.5" cy="21" r="1.3" fill="#FFF5E8" />
    <circle cx="24" cy="27" r="1.3" fill="#FFF5E8" />
    <circle cx="20.5" cy="31" r="1.2" fill="#FFF5E8" />
    <circle cx="27" cy="31" r="1.2" fill="#FFF5E8" />
  </svg>
);

export const CuteMousseCup: React.FC<IconProps & { accent?: string }> = ({
  className = 'w-14 h-14',
  accent = '#E8C98D',
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    {/* Swirled cream top */}
    <path
      d="M17 31C17 22.5 23.5 17.5 32 17.5C40.5 17.5 47 22.5 47 31Z"
      fill={accent}
      stroke="#795D4B"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M22.5 24.5C22.5 18.8 26.8 14.5 32 14.5C37.2 14.5 41.5 18.8 41.5 24.5Z"
      fill="#FFF5E8"
      stroke="#795D4B"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Heart topper */}
    <path
      d="M32 14.5C32 14.5 28 11 25.5 13C23.5 14.6 26.5 17.5 32 19.5C37.5 17.5 40.5 14.6 38.5 13C36 11 32 14.5 32 14.5Z"
      fill="#C9955C"
      stroke="#795D4B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Cup body */}
    <path
      d="M15 31H49L44 52C43.4 54.4 41.2 56 38.7 56H25.3C22.8 56 20.6 54.4 20 52L15 31Z"
      fill="#FFFAF2"
      stroke="#795D4B"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Inner mousse layer */}
    <path
      d="M17.5 39.5H46.5L44.2 50.8C43.7 52.8 41.9 54.2 39.8 54.2H24.2C22.1 54.2 20.3 52.8 19.8 50.8L17.5 39.5Z"
      fill="#49352D"
    />
    {/* Kawaii face on cup */}
    <circle cx="27" cy="46" r="1.4" fill="#FFF5E8" />
    <circle cx="37" cy="46" r="1.4" fill="#FFF5E8" />
    <path d="M29.8 47.5C30.8 48.8 33.2 48.8 34.2 47.5" stroke="#E8C98D" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const WavyDivider: React.FC<{
  fill?: string;
  className?: string;
  flip?: boolean;
}> = ({ fill = '#FFF5E8', className = 'w-full h-10 sm:h-14', flip = false }) => (
  <svg
    viewBox="0 0 1440 80"
    preserveAspectRatio="none"
    className={`${className} ${flip ? 'rotate-180' : ''} block`}
    aria-hidden="true"
  >
    <path
      d="M0,36 C120,76 240,-4 360,36 C480,76 600,-4 720,36 C840,76 960,-4 1080,36 C1200,76 1320,-4 1440,36 L1440,80 L0,80 Z"
      fill={fill}
    />
  </svg>
);

export const WashiTape: React.FC<{ color?: string; className?: string }> = ({
  color = '#E8C98D',
  className = 'w-20 h-6',
}) => (
  <svg viewBox="0 0 100 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 3L96 1L93 15L97 29L5 31L8 16L4 3Z"
      fill={color}
      fillOpacity="0.85"
      stroke="#795D4B"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M18 10L82 9" stroke="#FFFAF2" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="6 6" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
