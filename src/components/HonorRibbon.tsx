import { useId } from 'react';

interface HonorRibbonProps {
  colors: [string, string, string, string, string];
  bintangPita?: boolean;
  locked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const DIMENSIONS = {
  sm: { width: 56, height: 18 },
  md: { width: 76, height: 24 },
  lg: { width: 96, height: 30 },
} as const;

export function HonorRibbon({
  colors,
  bintangPita = false,
  locked = false,
  size = 'md',
  label,
}: HonorRibbonProps) {
  const uid = useId().replace(/:/g, '');
  const { width, height } = DIMENSIONS[size];
  const [c1, c2, c3, c4, c5] = colors;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 96 30"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`shrink-0 select-none ${locked ? 'opacity-35 grayscale' : 'drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]'}`}
    >
      <defs>
        <linearGradient id={`frame-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5de93" />
          <stop offset="50%" stopColor="#c8a24b" />
          <stop offset="100%" stopColor="#7a5b1e" />
        </linearGradient>
        <pattern
          id={`weave-${uid}`}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 1H4M0 3H4"
            stroke="#000000"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        </pattern>
        <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.24" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {/* Outer beveled brass/gold mount */}
      <rect
        x="0.5"
        y="0.5"
        width="95"
        height="29"
        rx="2.5"
        fill="#0d110f"
        stroke={`url(#frame-${uid})`}
        strokeWidth="1.5"
      />

      {/* 5-stripe military ribbon textile */}
      <g clipPath="inset(2.5px round 1.5px)">
        <rect x="2.5" y="2.5" width="21" height="25" fill={c1} />
        <rect x="23.5" y="2.5" width="9" height="25" fill={c2} />
        <rect x="32.5" y="2.5" width="31" height="25" fill={c3} />
        <rect x="63.5" y="2.5" width="9" height="25" fill={c4} />
        <rect x="72.5" y="2.5" width="21" height="25" fill={c5} />

        {/* Subtle woven silk texture & top-to-bottom depth */}
        <rect
          x="2.5"
          y="2.5"
          width="91"
          height="25"
          fill={`url(#weave-${uid})`}
        />
        <rect
          x="2.5"
          y="2.5"
          width="91"
          height="25"
          fill={`url(#sheen-${uid})`}
        />
      </g>

      {/* Optional central gold star clasp for Bintang Kehormatan / Piagam utama */}
      {bintangPita && (
        <g transform="translate(48 15)">
          <polygon
            points="0,-6.5 1.8,-2.1 6.5,-2.1 2.7,0.8 4.1,5.4 0,2.7 -4.1,5.4 -2.7,0.8 -6.5,-2.1 -1.8,-2.1"
            fill="#f7df8d"
            stroke="#5b4111"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}
