import React from 'react';

export type LogoVariant = 'dark' | 'light' | 'mono-white' | 'mono-black';

interface NutmegLogoSvgProps {
  variant?: LogoVariant;
  includeBackground?: boolean;
  compact?: boolean;
  className?: string;
  svgRef?: React.Ref<SVGSVGElement>;
}

export function getLogoPalette(variant: LogoVariant) {
  switch (variant) {
    case 'light':
      return {
        bg: '#FFFFFF',
        sky: '#0E97D8',
        cobalt: '#0B4B9E',
        droneBody: '#0F172A',
        droneDetail: '#FFFFFF',
        wordmark: '#0E97D8',
        eAccent: '#0B4B9E',
        subline: '#0B4B9E',
        tagline: '#1E293B',
      };
    case 'mono-white':
      return {
        bg: '#090B0E',
        sky: '#FFFFFF',
        cobalt: '#CBD5E1',
        droneBody: '#FFFFFF',
        droneDetail: '#090B0E',
        wordmark: '#FFFFFF',
        eAccent: '#E2E8F0',
        subline: '#FFFFFF',
        tagline: '#F8FAFC',
      };
    case 'mono-black':
      return {
        bg: '#FFFFFF',
        sky: '#090B0E',
        cobalt: '#334155',
        droneBody: '#090B0E',
        droneDetail: '#FFFFFF',
        wordmark: '#090B0E',
        eAccent: '#334155',
        subline: '#090B0E',
        tagline: '#0F172A',
      };
    case 'dark':
    default:
      return {
        bg: '#050608',
        sky: '#1AA8E8',
        cobalt: '#0B4B9E',
        droneBody: '#FFFFFF',
        droneDetail: '#050608',
        wordmark: '#1AA8E8',
        eAccent: '#0B4B9E',
        subline: '#1B62BC',
        tagline: '#FFFFFF',
      };
  }
}

export const NutmegLogoSvg: React.FC<NutmegLogoSvgProps> = ({
  variant = 'dark',
  includeBackground = false,
  compact = false,
  className = 'w-full h-auto',
  svgRef,
}) => {
  const c = getLogoPalette(variant);
  const viewBox = compact ? '0 0 760 280' : '0 0 820 380';

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Nutmeg Aerial Media — Perspective Elevated Logo"
    >
      {includeBackground && (
        <rect
          width={compact ? 760 : 820}
          height={compact ? 280 : 380}
          fill={c.bg}
        />
      )}

      <g transform={compact ? 'translate(-20, -22)' : 'translate(0, 0)'}>
        {/* Outer Sweeping Sky-Blue Arc */}
        <path
          d="M352 126 C210 128, 108 168, 92 222 C78 272, 144 316, 240 326 C158 308, 122 268, 134 222 C148 172, 232 138, 352 126 Z"
          fill={c.sky}
        />
        {/* Inner Sweeping Cobalt Arc */}
        <path
          d="M354 134 C228 138, 146 174, 134 220 C124 258, 162 292, 218 308 C174 286, 154 256, 162 222 C172 180, 242 146, 354 134 Z"
          fill={c.cobalt}
        />

        {/* Refined Quadcopter Drone Illustration */}
        <g transform="translate(342, 42)">
          {/* Rear-Left Rotor Motion Ring */}
          <ellipse cx="44" cy="40" rx="34" ry="8.5" stroke={c.sky} strokeWidth="2.4" />
          <ellipse cx="44" cy="40" rx="22" ry="4.5" stroke={c.sky} strokeWidth="1.2" opacity="0.65" />

          {/* Rear-Right Rotor Motion Ring */}
          <ellipse cx="144" cy="30" rx="32" ry="8" stroke={c.sky} strokeWidth="2.4" />
          <ellipse cx="144" cy="30" rx="20" ry="4.2" stroke={c.sky} strokeWidth="1.2" opacity="0.65" />

          {/* Front-Left Rotor Motion Ring */}
          <ellipse cx="56" cy="84" rx="36" ry="9" stroke={c.sky} strokeWidth="2.4" />
          <ellipse cx="56" cy="84" rx="22" ry="4.8" stroke={c.sky} strokeWidth="1.2" opacity="0.65" />

          {/* Front-Right Rotor Motion Ring */}
          <ellipse cx="188" cy="60" rx="34" ry="8.5" stroke={c.sky} strokeWidth="2.4" />
          <ellipse cx="188" cy="60" rx="21" ry="4.5" stroke={c.sky} strokeWidth="1.2" opacity="0.65" />

          {/* Landing Skids */}
          <path
            d="M84 94 L76 116 M124 92 L134 114 M64 118 L142 114"
            stroke={c.droneBody}
            strokeWidth="3.8"
            strokeLinecap="round"
          />

          {/* Drone Arms & Motors */}
          {/* Rear-Left Arm */}
          <path d="M98 64 L48 50 L44 40" stroke={c.droneBody} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="38" y="38" width="12" height="14" rx="3" fill={c.droneBody} />

          {/* Rear-Right Arm */}
          <path d="M128 60 L144 42 L144 30" stroke={c.droneBody} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="138" y="28" width="12" height="14" rx="3" fill={c.droneBody} />

          {/* Front-Left Arm */}
          <path d="M96 74 L60 92 L56 84" stroke={c.droneBody} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="50" y="82" width="13" height="16" rx="3.5" fill={c.droneBody} />

          {/* Front-Right Arm */}
          <path d="M140 68 L184 68 L188 60" stroke={c.droneBody} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="181" y="58" width="13" height="16" rx="3.5" fill={c.droneBody} />

          {/* Central Fuselage Canopy */}
          <path
            d="M78 68 C82 48, 108 42, 134 46 C154 49, 164 60, 160 76 C156 90, 134 98, 104 94 C84 91, 74 82, 78 68 Z"
            fill={c.droneBody}
          />
          {/* Aerodynamic Top Fuselage Vent Accent */}
          <path
            d="M100 50 C114 48, 134 52, 146 62 C132 58, 112 56, 96 58 Z"
            fill={c.droneDetail}
            opacity="0.85"
          />

          {/* Motion Speed Streaks */}
          <path d="M68 88 L22 114" stroke={c.droneBody} strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          <path d="M52 104 L12 126" stroke={c.sky} strokeWidth="2" strokeLinecap="round" opacity="0.85" />

          {/* Gimbal & Camera Lens */}
          <circle cx="132" cy="82" r="15" fill={c.droneDetail} stroke={c.droneBody} strokeWidth="2.5" />
          <circle cx="132" cy="82" r="9.5" stroke={c.sky} strokeWidth="2.4" />
          <circle cx="132" cy="82" r="4" fill={c.sky} />
          <circle cx="134.5" cy="79.5" r="1.6" fill="#FFFFFF" />
        </g>

        {/* Bold Wide Geometric Wordmark: NUTMEG (Custom Vector Lettering for Zero-Font-Shift Print Fidelity) */}
        <g transform="translate(178, 176)">
          {/* N */}
          <path d="M0 78 V4 H18 L54 52 V4 H70 V78 H53 L16 28 V78 H0 Z" fill={c.wordmark} />
          {/* U */}
          <path
            d="M90 4 H107 V48 C107 60, 114 65, 126 65 C138 65, 145 60, 145 48 V4 H162 V49 C162 69, 149 80, 126 80 C103 80, 90 69, 90 49 V4 Z"
            fill={c.wordmark}
          />
          {/* T */}
          <path d="M178 4 H246 V18 H220 V78 H204 V18 H178 V4 Z" fill={c.wordmark} />
          {/* M */}
          <path d="M262 78 V4 H282 L305 46 L328 4 H348 V78 H332 V29 L311 68 H299 L278 29 V78 H262 Z" fill={c.wordmark} />
          {/* E (Signature Two-Tone Bar!) */}
          <path d="M368 4 H432 V18 H368 V4 Z" fill={c.eAccent} />
          <path d="M368 18 H385 V33 H424 V47 H385 V64 H433 V78 H368 V18 Z" fill={c.wordmark} />
          {/* G */}
          <path
            d="M488 4 C506 4, 519 11, 524 23 L507 29 C503 21, 497 18, 488 18 C473 18, 465 27, 465 41 C465 55, 473 65, 489 65 C501 65, 509 59, 511 50 H488 V37 H528 V45 C528 67, 513 80, 488 80 C461 80, 447 64, 447 41 C447 18, 462 4, 488 4 Z"
            fill={c.wordmark}
          />
        </g>

        {/* Sub-line: — AERIAL MEDIA — */}
        <g transform="translate(178, 286)">
          <line x1="2" y1="0" x2="72" y2="0" stroke={c.sky} strokeWidth="3" strokeLinecap="round" />
          <text
            x="264"
            y="8"
            textAnchor="middle"
            fill={c.subline}
            fontFamily="'Outfit', 'Helvetica Neue', Arial, sans-serif"
            fontWeight="700"
            fontSize="26"
            letterSpacing="9"
          >
            AERIAL MEDIA
          </text>
          <line x1="456" y1="0" x2="528" y2="0" stroke={c.sky} strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Tagline: PERSPECTIVE ELEVATED */}
        {!compact && (
          <text
            x="442"
            y="334"
            textAnchor="middle"
            fill={c.tagline}
            fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
            fontWeight="500"
            fontSize="16"
            letterSpacing="10.5"
          >
            PERSPECTIVE ELEVATED
          </text>
        )}
      </g>
    </svg>
  );
};
