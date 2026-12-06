import React from 'react';

interface MountainLogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export const MountainLogo: React.FC<MountainLogoProps> = ({
  className = 'text-antique-gold shrink-0',
  width = 32,
  height = 24,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 32 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 21L11.5 6L18.5 16.5L22.5 11L30 21H2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 21L14.5 12L18.5 17.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
