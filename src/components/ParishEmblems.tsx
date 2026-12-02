import React from 'react';

export const CrossBadgeIcon: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'sm' }) => {
  const boxClass = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const svgSize = size === 'sm' ? 15 : 16;
  return (
    <span
      className={`inline-flex items-center justify-center ${boxClass} rounded-full bg-light-secondary-container border border-amber-gold/30 shrink-0`}
      aria-hidden="true"
    >
      <svg width={svgSize} height={svgSize} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 1.75V14.25" stroke="#D99B26" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M3.75 5.75H12.25" stroke="#D99B26" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
};

export const KakaoIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 3.75C6.89137 3.75 2.75 7.01832 2.75 11.05C2.75 13.6606 4.48715 15.9511 7.09749 17.2435L6.03846 21.127C5.94647 21.4642 6.32929 21.7347 6.62519 21.5382L11.2581 18.4622C11.5016 18.4871 11.7491 18.5 12 18.5C17.1086 18.5 21.25 15.2317 21.25 11.2C21.25 7.16832 17.1086 3.75 12 3.75Z"
      fill="#191919"
    />
  </svg>
);

export const SanctuaryArchMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="340"
    height="440"
    viewBox="0 0 340 440"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M40 440V170C40 98.203 98.203 40 170 40C241.797 40 300 98.203 300 170V440"
      stroke="#D99B26"
      strokeOpacity="0.18"
      strokeWidth="1"
    />
    <path
      d="M64 440V174C64 115.458 111.458 68 170 68C228.542 68 276 115.458 276 174V440"
      stroke="#002046"
      strokeOpacity="0.06"
      strokeWidth="1"
    />
  </svg>
);
