import { useId } from 'react';

export function HourglassRelic({ size = 48, className = '' }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`hgGold_${uid}`} x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="50%" stopColor="#F2C14E" />
          <stop offset="100%" stopColor="#9A6819" />
        </linearGradient>
        <linearGradient id={`hgSand_${uid}`} x1="32" y1="22" x2="32" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF9E44" />
          <stop offset="100%" stopColor="#F2C14E" />
        </linearGradient>
      </defs>
      {/* Caps & pillars */}
      <rect x="16" y="8" width="32" height="3.5" rx="1.5" fill={`url(#${`hgGold_${uid}`})`} />
      <rect x="16" y="52.5" width="32" height="3.5" rx="1.5" fill={`url(#${`hgGold_${uid}`})`} />
      <line x1="20" y1="11.5" x2="20" y2="52.5" stroke={`url(#${`hgGold_${uid}`})`} strokeWidth="1.6" strokeOpacity="0.65" />
      <line x1="44" y1="11.5" x2="44" y2="52.5" stroke={`url(#${`hgGold_${uid}`})`} strokeWidth="1.6" strokeOpacity="0.65" />
      {/* Glass bulbs */}
      <path
        d="M23 11.5H41C41 21 34 28 32 32C34 36 41 43 41 52.5H23C23 43 30 36 32 32C30 28 23 21 23 11.5Z"
        fill="rgba(127, 231, 255, 0.08)"
        stroke={`url(#${`hgGold_${uid}`})`}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Glowing sand */}
      <path d="M26 22H38C36.6 25.5 34 28.5 32 30.2C30 28.5 27.4 25.5 26 22Z" fill={`url(#${`hgSand_${uid}`})`} fillOpacity="0.88" />
      <path d="M25.5 51H38.5C37.5 46.2 34.4 43.2 32 41.2C29.6 43.2 26.5 46.2 25.5 51Z" fill={`url(#${`hgSand_${uid}`})`} />
      <line x1="32" y1="32" x2="32" y2="43" stroke="#FFF2C2" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="1.5 2.5" />
    </svg>
  );
}

export function LanternMapRelic({ size = 48, className = '' }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`lmGold_${uid}`} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="50%" stopColor="#F2C14E" />
          <stop offset="100%" stopColor="#9A6819" />
        </linearGradient>
        <radialGradient id={`lmGlow_${uid}`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#FFE99B" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FF8A2B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#4A0E1F" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Folded antique charter map backing */}
      <path
        d="M10 18L24 14L40 18L54 14V48L40 52L24 48L10 52V18Z"
        fill="rgba(74, 14, 31, 0.42)"
        stroke={`url(#${`lmGold_${uid}`})`}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="24" y1="14" x2="24" y2="48" stroke={`url(#${`lmGold_${uid}`})`} strokeOpacity="0.32" strokeWidth="1" />
      <line x1="40" y1="18" x2="40" y2="52" stroke={`url(#${`lmGold_${uid}`})`} strokeOpacity="0.32" strokeWidth="1" />
      {/* Dotted route & compass star */}
      <path d="M16 40C22 36 25 28 32 29C39 30 42 23 48 22" stroke="#F2C14E" strokeOpacity="0.65" strokeWidth="1.3" strokeDasharray="2.5 2.5" />
      {/* Central glowing lantern */}
      <circle cx="32" cy="31" r="15" fill={`url(#${`lmGlow_${uid}`})`} />
      <path d="M29 19H35L37 23H27L29 19Z" fill={`url(#${`lmGold_${uid}`})`} />
      <rect x="27" y="23" width="10" height="14" rx="1.5" fill="rgba(255, 224, 130, 0.25)" stroke={`url(#${`lmGold_${uid}`})`} strokeWidth="1.6" />
      <rect x="25.5" y="37" width="13" height="3" rx="1" fill={`url(#${`lmGold_${uid}`})`} />
      <path d="M32 26C33.6 28.4 33.8 31.2 32 33.4C30.2 31.2 30.4 28.4 32 26Z" fill="#FFF7D6" />
    </svg>
  );
}

export function GoldenKeyRelic({ size = 48, className = '' }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`gkGold_${uid}`} x1="10" y1="54" x2="54" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9A6819" />
          <stop offset="48%" stopColor="#F2C14E" />
          <stop offset="100%" stopColor="#FFF4C8" />
        </linearGradient>
      </defs>
      {/* Ornate bow ring */}
      <circle cx="21" cy="43" r="10.5" fill="rgba(242, 193, 78, 0.1)" stroke={`url(#${`gkGold_${uid}`})`} strokeWidth="2.2" />
      <circle cx="21" cy="43" r="5" stroke={`url(#${`gkGold_${uid}`})`} strokeWidth="1.3" strokeOpacity="0.7" />
      <path d="M21 30.5V34M21 52V55.5M8.5 43H12M30 43H33.5" stroke={`url(#${`gkGold_${uid}`})`} strokeWidth="1.4" strokeLinecap="round" />
      {/* Shaft & teeth */}
      <path
        d="M28.5 35.5L51 13M44 20L50.5 26.5M48 16L53 21"
        stroke={`url(#${`gkGold_${uid}`})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Star glint */}
      <path d="M47 33L48.3 36.7L52 38L48.3 39.3L47 43L45.7 39.3L42 38L45.7 36.7L47 33Z" fill="#FFF0B8" fillOpacity="0.85" />
    </svg>
  );
}
