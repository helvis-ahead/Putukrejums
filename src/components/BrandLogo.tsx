/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export default function BrandLogo({
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
}: BrandLogoProps) {
  const isDark = variant === 'dark';
  const textColor = isDark ? '#262632' : '#FFFFFF';
  const symbolColor = isDark ? '#B6A8CC' : '#CEC1DF';
  const subtitleColor = isDark ? '#4A4658' : '#F7F4FA';

  // Dimension presets
  const iconHeight = size === 'sm' ? 28 : size === 'lg' ? 44 : 34;

  return (
    <div className="inline-flex flex-col items-center select-none text-center">
      {/* Brand Monogram Dandelion & Loop Symbol from Brand Guide */}
      <svg
        height={iconHeight}
        viewBox="0 0 160 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
        aria-hidden="true"
      >
        {/* Dandelion florets / seed head */}
        <g stroke={symbolColor} strokeWidth="1.6" strokeLinecap="round" opacity="0.95">
          {/* Central stemlets */}
          <line x1="77" y1="42" x2="77" y2="28" />
          <circle cx="77" cy="27" r="1.5" fill={symbolColor} />

          <line x1="77" y1="42" x2="72" y2="29" />
          <circle cx="71.5" cy="28" r="1.5" fill={symbolColor} />

          <line x1="77" y1="42" x2="82" y2="29" />
          <circle cx="82.5" cy="28" r="1.5" fill={symbolColor} />

          <line x1="77" y1="42" x2="67" y2="31" />
          <circle cx="66" cy="30" r="1.5" fill={symbolColor} />

          <line x1="77" y1="42" x2="87" y2="31" />
          <circle cx="88" cy="30" r="1.5" fill={symbolColor} />

          <line x1="77" y1="42" x2="62" y2="34" />
          <circle cx="61" cy="33.5" r="1.5" fill={symbolColor} />

          <line x1="77" y1="42" x2="92" y2="34" />
          <circle cx="93" cy="33.5" r="1.5" fill={symbolColor} />

          <line x1="77" y1="42" x2="58" y2="38" />
          <circle cx="57" cy="37.5" r="1.5" fill={symbolColor} />

          <line x1="77" y1="42" x2="96" y2="38" />
          <circle cx="97" cy="37.5" r="1.5" fill={symbolColor} />
        </g>

        {/* Monoline 'P' signature flourish curve */}
        <path
          d="M 32 45 
             C 52 45, 66 43, 77 43 
             C 80 32, 94 31, 98 42
             C 101 53, 86 64, 75 64
             C 65 64, 60 52, 70 38
             L 64 74
             M 77 43 
             C 90 43, 110 44, 138 43"
          stroke={symbolColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      {/* Brand Name Typography */}
      <span
        style={{ color: textColor }}
        className={`font-sans font-semibold tracking-[0.18em] uppercase ${
          size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-2xl' : 'text-base sm:text-lg'
        } leading-tight mt-1`}
      >
        PUTUKRĒJUMS
      </span>

      {/* Brand Subtitle from Brand Guide */}
      {showSubtitle && (
        <span
          style={{ color: subtitleColor }}
          className={`font-sans font-medium tracking-[0.22em] uppercase opacity-85 ${
            size === 'sm' ? 'text-[8px]' : size === 'lg' ? 'text-[11px]' : 'text-[9px] sm:text-[10px]'
          } mt-0.5`}
        >
          IZAUGSMES UN ATPŪTAS VIETA
        </span>
      )}
    </div>
  );
}
