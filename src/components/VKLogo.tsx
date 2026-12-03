import React from 'react';

interface VKLogoProps {
  size?: 'sm' | 'md' | 'lg';
  lightV?: boolean;
}

export const VKLogo: React.FC<VKLogoProps> = ({ size = 'md', lightV = false }) => {
  const dim = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';
  return (
    <svg viewBox="0 0 48 48" className={dim} fill="none" aria-label="VK Logo">
      <path
        d="M5 10H13.5L20 27.5L26.5 10H33.5L23.2 38H16.2L5 10Z"
        fill={lightV ? '#FFFFFF' : '#171923'}
      />
      <path
        d="M27.5 10H34.5V21.5L43 10H46L37.8 23.8L46.5 38H40L34.5 28.2V38H27.5V10Z"
        fill="#FFE500"
      />
    </svg>
  );
};
