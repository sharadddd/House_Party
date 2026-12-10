import { useId } from 'react';

/**
 * Custom SVG Molten Gold Crest — Offbeat Private Winter Gathering Emblem.
 * Pure vector geometry matching the Obsidian / Wine / Emerald / Gold palette.
 */
export function BrandCrest({ size = 84, label = 'OB', compact = false, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `crestGold_${uid}`;
  const fillGradId = `crestFill_${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldGradId} x1="12" y1="8" x2="108" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0BA" />
          <stop offset="45%" stopColor="#F2C14E" />
          <stop offset="100%" stopColor="#A6741D" />
        </linearGradient>
        <radialGradient id={fillGradId} cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#2B0914" />
          <stop offset="65%" stopColor="#12060A" />
          <stop offset="100%" stopColor="#0A0506" />
        </radialGradient>
      </defs>

      {/* Outer octagon crest */}
      <polygon
        points="60,6 98,22 114,60 98,98 60,114 22,98 6,60 22,22"
        fill={`url(#${fillGradId})`}
        stroke={`url(#${goldGradId})`}
        strokeWidth="2.2"
      />

      {/* Inner hairline bevel */}
      <polygon
        points="60,13 93,27 107,60 93,93 60,107 27,93 13,60 27,27"
        fill="none"
        stroke={`url(#${goldGradId})`}
        strokeOpacity="0.48"
        strokeWidth="1"
      />

      {/* Winter North Star top accent */}
      <path
        d="M60 19 L62.2 25.8 L69 28 L62.2 30.2 L60 37 L57.8 30.2 L51 28 L57.8 25.8 Z"
        fill={`url(#${goldGradId})`}
      />

      {!compact && (
        <>
          <path
            d="M24 60 C24 44, 34 31, 46 26"
            stroke={`url(#${goldGradId})`}
            strokeOpacity="0.38"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M96 60 C96 44, 86 31, 74 26"
            stroke={`url(#${goldGradId})`}
            strokeOpacity="0.38"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Monogram */}
      <text
        x="60"
        y="68"
        textAnchor="middle"
        fill={`url(#${goldGradId})`}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="700"
        fontSize="30"
        letterSpacing="0.5"
      >
        {label}
      </text>

      {!compact && (
        <text
          x="60"
          y="87"
          textAnchor="middle"
          fill="#F7E3AC"
          fillOpacity="0.9"
          fontFamily="'Cinzel', Georgia, serif"
          fontWeight="600"
          fontSize="7.4"
          letterSpacing="2.8"
        >
          OFFBEAT
        </text>
      )}

      <polygon points="60,96 63,99.5 60,103 57,99.5" fill={`url(#${goldGradId})`} fillOpacity="0.82" />
    </svg>
  );
}
