import React from 'react';

interface ExperienceIllustrationProps {
  variant: 'nature-walk' | 'garhwali-cuisine' | 'local-sightseeing';
}

export const ExperienceIllustration: React.FC<ExperienceIllustrationProps> = React.memo(
  ({ variant }) => {
  if (variant === 'nature-walk') {
    return (
      <div
        className="w-full aspect-[4/3] rounded-md border border-outline-variant bg-deep-forest-green text-warm-ivory overflow-hidden relative flex flex-col justify-between p-6 sm:p-8"
        role="img"
        aria-label="Editorial botanical illustration of deodar pine trees and Mussoorie ridge trails"
      >
        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-warm-sand">
          <span>Forest Trail Plate</span>
          <span>Deodar &amp; Oak Ridge</span>
        </div>
        <svg viewBox="0 0 400 220" className="w-full h-44 sm:h-52 text-warm-ivory/90" fill="none" aria-hidden="true">
          <path d="M0 190 Q90 135 190 165 T400 140 L400 220 L0 220 Z" fill="#3E4A37" fillOpacity="0.55" />
          <path d="M0 205 Q140 160 270 185 T400 175 L400 220 L0 220 Z" fill="#8D9B84" fillOpacity="0.3" />
          <path d="M85 188 L85 65 M85 88 L62 110 M85 88 L108 110 M85 112 L55 140 M85 112 L115 140 M85 138 L50 168 M85 138 L120 168" stroke="#D9C9AE" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M165 182 L165 44 M165 68 L138 96 M165 68 L192 96 M165 98 L130 130 M165 98 L200 130 M165 130 L124 162 M165 130 L206 162" stroke="#F7F4EC" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M265 186 L265 78 M265 100 L244 122 M265 100 L286 122 M265 124 L238 150 M265 124 L292 150" stroke="#B49460" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="330" cy="54" r="22" stroke="#B49460" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M35 206 C130 198, 220 184, 345 192" stroke="#B49460" strokeWidth="1.4" strokeDasharray="4 4" />
        </svg>
        <div className="flex items-center justify-between border-t border-warm-ivory/15 pt-3 text-xs text-warm-sand">
          <span>Guided Morning &amp; Dusk Walks</span>
          <span>Mussoorie Ridge</span>
        </div>
      </div>
    );
  }

  if (variant === 'garhwali-cuisine') {
    return (
      <div
        className="w-full aspect-[4/3] rounded-md border border-outline-variant bg-surface-container-high text-on-surface overflow-hidden relative flex flex-col justify-between p-6 sm:p-8"
        role="img"
        aria-label="Editorial culinary plate illustration of a traditional brass Garhwali thali"
      >
        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-tertiary">
          <span>Homestay Kitchen</span>
          <span>Garhwali Pantry</span>
        </div>
        <svg viewBox="0 0 400 220" className="w-full h-44 sm:h-52" fill="none" aria-hidden="true">
          <circle cx="200" cy="110" r="84" fill="#F7F4EC" stroke="#755A2C" strokeWidth="1.8" />
          <circle cx="200" cy="110" r="74" stroke="#B49460" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="200" cy="126" r="30" fill="#D9C9AE" fillOpacity="0.45" stroke="#755A2C" strokeWidth="1.4" />
          <circle cx="155" cy="84" r="18" fill="#F3F1E9" stroke="#20382C" strokeWidth="1.4" />
          <circle cx="200" cy="70" r="16" fill="#F3F1E9" stroke="#20382C" strokeWidth="1.4" />
          <circle cx="245" cy="84" r="18" fill="#F3F1E9" stroke="#20382C" strokeWidth="1.4" />
          <path d="M298 62 C308 88, 308 132, 298 158" stroke="#20382C" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M102 62 C92 88, 92 132, 102 158" stroke="#20382C" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M188 122 Q200 112 212 122 Q200 134 188 122 Z" fill="#3E4A37" fillOpacity="0.65" />
        </svg>
        <div className="flex items-center justify-between border-t border-outline-variant pt-3 text-xs text-on-surface-variant">
          <span>Pahadi Lentils · Mandua Roti · Seasonal Greens</span>
          <span>Prepared Fresh</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full aspect-[4/3] rounded-md border border-outline-variant bg-surface text-on-surface overflow-hidden relative flex flex-col justify-between p-6 sm:p-8"
      role="img"
      aria-label="Editorial heritage map illustration of Landour and Mussoorie hillside ridges"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-widest text-tertiary">
        <span>Ridge Folio</span>
        <span>Landour &amp; Mussoorie</span>
      </div>
      <svg viewBox="0 0 400 220" className="w-full h-44 sm:h-52" fill="none" aria-hidden="true">
        <path d="M20 165 Q95 95 170 130 T380 85" stroke="#8D9B84" strokeWidth="1.4" />
        <path d="M20 185 Q120 120 225 148 T380 115" stroke="#20382C" strokeWidth="1.8" />
        <path d="M55 156 C125 142, 165 98, 225 104 C275 108, 305 78, 355 72" stroke="#B49460" strokeWidth="1.8" strokeDasharray="5 4" />
        <circle cx="95" cy="142" r="5" fill="#20382C" />
        <circle cx="205" cy="105" r="6" fill="#B49460" stroke="#20382C" strokeWidth="1.5" />
        <circle cx="325" cy="76" r="5" fill="#20382C" />
        <path d="M335 162 L335 130 M320 146 L350 146" stroke="#755A2C" strokeWidth="1.2" />
        <circle cx="335" cy="146" r="14" stroke="#755A2C" strokeWidth="1.2" />
      </svg>
      <div className="flex items-center justify-between border-t border-outline-variant pt-3 text-xs text-on-surface-variant">
        <span>Landour Bakeries · Camel’s Back Road · Quiet Viewpoints</span>
        <span>Cab Assistance</span>
      </div>
    </div>
  );
  }
);

ExperienceIllustration.displayName = 'ExperienceIllustration';
