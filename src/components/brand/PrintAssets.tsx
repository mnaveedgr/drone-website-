import React from 'react';
import { getLogoPalette, LogoVariant } from './NutmegLogoSvg';
import { useTransparentHeaderLogo } from '../../utils/logoProcessor';

interface DecalProps {
  variant?: 'dark' | 'light';
  showCutLine?: boolean;
  svgRef?: React.Ref<SVGSVGElement>;
  className?: string;
}

export const NutmegDecalSvg: React.FC<DecalProps> = ({
  variant = 'dark',
  showCutLine = true,
  svgRef,
  className = 'w-full h-auto',
}) => {
  const headerLogoUrl = useTransparentHeaderLogo();
  const isDark = variant === 'dark';
  const bg = isDark ? '#07090D' : '#FFFFFF';
  const ringStroke = isDark ? '#1AA8E8' : '#0B4B9E';
  const ringInner = isDark ? '#0B4B9E' : '#1AA8E8';
  const labelColor = isDark ? '#CBD5E1' : '#334155';
  const p = getLogoPalette(isDark ? 'dark' : 'light');

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1000 1000"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="5-inch Circular Vinyl Decal — Nutmeg Aerial Media"
    >
      <defs>
        <path id="decalTopArc" d="M 155,500 A 345,345 0 1,1 845,500" />
        <path id="decalBottomArc" d="M 135,515 A 365,365 0 0,0 865,515" />
      </defs>

      {/* Outer Bleed Circle (5.25" bleed boundary) */}
      <circle cx="500" cy="500" r="480" fill={bg} />

      {/* Outer Vinyl Trim Ring */}
      <circle cx="500" cy="500" r="440" stroke={ringStroke} strokeWidth="7" />
      <circle cx="500" cy="500" r="422" stroke={ringInner} strokeWidth="2.5" opacity="0.85" />

      {/* Optional Die-Cut Contour Line Preview (5.00" exact trim) */}
      {showCutLine && (
        <circle
          cx="500"
          cy="500"
          r="462"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeDasharray="10 8"
          opacity="0.7"
        />
      )}

      {/* Curved Top Credential Arc */}
      <text
        fill={labelColor}
        fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
        fontWeight="600"
        fontSize="24"
        letterSpacing="6.5"
      >
        <textPath href="#decalTopArc" startOffset="50%" textAnchor="middle">
          FAA CERTIFIED  •  FULLY INSURED
        </textPath>
      </text>

      {/* Curved Bottom Web Address Arc */}
      <text
        fill={p.sky}
        fontFamily="'Outfit', 'Helvetica Neue', Arial, sans-serif"
        fontWeight="700"
        fontSize="26"
        letterSpacing="5.5"
      >
        <textPath href="#decalBottomArc" startOffset="50%" textAnchor="middle">
          NUTMEGAERIALMEDIA.COM
        </textPath>
      </text>

      {isDark ? (
        <image
          href={headerLogoUrl}
          x="150"
          y="290"
          width="700"
          height="400"
          preserveAspectRatio="xMidYMid meet"
        />
      ) : (
        /* Light Vinyl Vector Emblem */
        <g transform="translate(132, 290) scale(0.88)">
          <path
            d="M352 126 C210 128, 108 168, 92 222 C78 272, 144 316, 240 326 C158 308, 122 268, 134 222 C148 172, 232 138, 352 126 Z"
            fill={p.sky}
          />
          <path
            d="M354 134 C228 138, 146 174, 134 220 C124 258, 162 292, 218 308 C174 286, 154 256, 162 222 C172 180, 242 146, 354 134 Z"
            fill={p.cobalt}
          />
          <g transform="translate(342, 42)">
            <ellipse cx="44" cy="40" rx="34" ry="8.5" stroke={p.sky} strokeWidth="2.6" />
            <ellipse cx="144" cy="30" rx="32" ry="8" stroke={p.sky} strokeWidth="2.6" />
            <ellipse cx="56" cy="84" rx="36" ry="9" stroke={p.sky} strokeWidth="2.6" />
            <ellipse cx="188" cy="60" rx="34" ry="8.5" stroke={p.sky} strokeWidth="2.6" />
            <path d="M84 94 L76 116 M124 92 L134 114 M64 118 L142 114" stroke={p.droneBody} strokeWidth="4" strokeLinecap="round" />
            <path d="M98 64 L48 50 L44 40" stroke={p.droneBody} strokeWidth="7" strokeLinecap="round" />
            <rect x="38" y="38" width="12" height="14" rx="3" fill={p.droneBody} />
            <path d="M128 60 L144 42 L144 30" stroke={p.droneBody} strokeWidth="6.5" strokeLinecap="round" />
            <rect x="138" y="28" width="12" height="14" rx="3" fill={p.droneBody} />
            <path d="M96 74 L60 92 L56 84" stroke={p.droneBody} strokeWidth="8" strokeLinecap="round" />
            <rect x="50" y="82" width="13" height="16" rx="3.5" fill={p.droneBody} />
            <path d="M140 68 L184 68 L188 60" stroke={p.droneBody} strokeWidth="7.5" strokeLinecap="round" />
            <rect x="181" y="58" width="13" height="16" rx="3.5" fill={p.droneBody} />
            <path
              d="M78 68 C82 48, 108 42, 134 46 C154 49, 164 60, 160 76 C156 90, 134 98, 104 94 C84 91, 74 82, 78 68 Z"
              fill={p.droneBody}
            />
            <circle cx="132" cy="82" r="15" fill={p.droneDetail} stroke={p.droneBody} strokeWidth="2.5" />
            <circle cx="132" cy="82" r="9.5" stroke={p.sky} strokeWidth="2.5" />
            <circle cx="132" cy="82" r="4" fill={p.sky} />
          </g>
          <g transform="translate(178, 176)">
            <path d="M0 78 V4 H18 L54 52 V4 H70 V78 H53 L16 28 V78 H0 Z" fill={p.wordmark} />
            <path d="M90 4 H107 V48 C107 60, 114 65, 126 65 C138 65, 145 60, 145 48 V4 H162 V49 C162 69, 149 80, 126 80 C103 80, 90 69, 90 49 V4 Z" fill={p.wordmark} />
            <path d="M178 4 H246 V18 H220 V78 H204 V18 H178 V4 Z" fill={p.wordmark} />
            <path d="M262 78 V4 H282 L305 46 L328 4 H348 V78 H332 V29 L311 68 H299 L278 29 V78 H262 Z" fill={p.wordmark} />
            <path d="M368 4 H432 V18 H368 V4 Z" fill={p.eAccent} />
            <path d="M368 18 H385 V33 H424 V47 H385 V64 H433 V78 H368 V18 Z" fill={p.wordmark} />
            <path d="M488 4 C506 4, 519 11, 524 23 L507 29 C503 21, 497 18, 488 18 C473 18, 465 27, 465 41 C465 55, 473 65, 489 65 C501 65, 509 59, 511 50 H488 V37 H528 V45 C528 67, 513 80, 488 80 C461 80, 447 64, 447 41 C447 18, 462 4, 488 4 Z" fill={p.wordmark} />
          </g>
          <g transform="translate(178, 286)">
            <line x1="2" y1="0" x2="72" y2="0" stroke={p.sky} strokeWidth="3" strokeLinecap="round" />
            <text
              x="264"
              y="8"
              textAnchor="middle"
              fill={p.subline}
              fontFamily="'Outfit', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="700"
              fontSize="26"
              letterSpacing="9"
            >
              AERIAL MEDIA
            </text>
            <line x1="456" y1="0" x2="528" y2="0" stroke={p.sky} strokeWidth="3" strokeLinecap="round" />
          </g>
          <text
            x="442"
            y="334"
            textAnchor="middle"
            fill={p.tagline}
            fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
            fontWeight="500"
            fontSize="16"
            letterSpacing="10.5"
          >
            PERSPECTIVE ELEVATED
          </text>
        </g>
      )}
    </svg>
  );
};

interface BumperProps {
  variant?: 'dark' | 'light';
  svgRef?: React.Ref<SVGSVGElement>;
  className?: string;
}

export const NutmegBumperSvg: React.FC<BumperProps> = ({
  variant = 'dark',
  svgRef,
  className = 'w-full h-auto',
}) => {
  const headerLogoUrl = useTransparentHeaderLogo();
  const isDark = variant === 'dark';
  const bg = isDark ? '#07090D' : '#FFFFFF';
  const p = getLogoPalette(isDark ? 'dark' : 'light');
  const textPrimary = isDark ? '#F8FAFC' : '#0F172A';
  const textMuted = isDark ? '#CBD5E1' : '#334155';

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1150 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="11.5 x 3 inch Bumper Sticker — Nutmeg Aerial Media"
    >
      <rect width="1150" height="300" rx="14" fill={bg} />
      <rect x="14" y="14" width="1122" height="272" rx="8" stroke={p.sky} strokeWidth="3" opacity="0.85" />

      {isDark ? (
        <image
          href={headerLogoUrl}
          x="46"
          y="34"
          width="535"
          height="232"
          preserveAspectRatio="xMidYMid meet"
        />
      ) : (
        <g transform="translate(24, 18) scale(0.76)">
          <path
            d="M352 126 C210 128, 108 168, 92 222 C78 272, 144 316, 240 326 C158 308, 122 268, 134 222 C148 172, 232 138, 352 126 Z"
            fill={p.sky}
          />
          <path
            d="M354 134 C228 138, 146 174, 134 220 C124 258, 162 292, 218 308 C174 286, 154 256, 162 222 C172 180, 242 146, 354 134 Z"
            fill={p.cobalt}
          />
          <g transform="translate(342, 42)">
            <ellipse cx="44" cy="40" rx="34" ry="8.5" stroke={p.sky} strokeWidth="2.6" />
            <ellipse cx="144" cy="30" rx="32" ry="8" stroke={p.sky} strokeWidth="2.6" />
            <ellipse cx="56" cy="84" rx="36" ry="9" stroke={p.sky} strokeWidth="2.6" />
            <ellipse cx="188" cy="60" rx="34" ry="8.5" stroke={p.sky} strokeWidth="2.6" />
            <path d="M84 94 L76 116 M124 92 L134 114 M64 118 L142 114" stroke={p.droneBody} strokeWidth="4" strokeLinecap="round" />
            <path d="M98 64 L48 50 L44 40" stroke={p.droneBody} strokeWidth="7" strokeLinecap="round" />
            <rect x="38" y="38" width="12" height="14" rx="3" fill={p.droneBody} />
            <path d="M128 60 L144 42 L144 30" stroke={p.droneBody} strokeWidth="6.5" strokeLinecap="round" />
            <rect x="138" y="28" width="12" height="14" rx="3" fill={p.droneBody} />
            <path d="M96 74 L60 92 L56 84" stroke={p.droneBody} strokeWidth="8" strokeLinecap="round" />
            <rect x="50" y="82" width="13" height="16" rx="3.5" fill={p.droneBody} />
            <path d="M140 68 L184 68 L188 60" stroke={p.droneBody} strokeWidth="7.5" strokeLinecap="round" />
            <rect x="181" y="58" width="13" height="16" rx="3.5" fill={p.droneBody} />
            <path
              d="M78 68 C82 48, 108 42, 134 46 C154 49, 164 60, 160 76 C156 90, 134 98, 104 94 C84 91, 74 82, 78 68 Z"
              fill={p.droneBody}
            />
            <circle cx="132" cy="82" r="15" fill={p.droneDetail} stroke={p.droneBody} strokeWidth="2.5" />
            <circle cx="132" cy="82" r="9.5" stroke={p.sky} strokeWidth="2.5" />
            <circle cx="132" cy="82" r="4" fill={p.sky} />
          </g>
          <g transform="translate(178, 176)">
            <path d="M0 78 V4 H18 L54 52 V4 H70 V78 H53 L16 28 V78 H0 Z" fill={p.wordmark} />
            <path d="M90 4 H107 V48 C107 60, 114 65, 126 65 C138 65, 145 60, 145 48 V4 H162 V49 C162 69, 149 80, 126 80 C103 80, 90 69, 90 49 V4 Z" fill={p.wordmark} />
            <path d="M178 4 H246 V18 H220 V78 H204 V18 H178 V4 Z" fill={p.wordmark} />
            <path d="M262 78 V4 H282 L305 46 L328 4 H348 V78 H332 V29 L311 68 H299 L278 29 V78 H262 Z" fill={p.wordmark} />
            <path d="M368 4 H432 V18 H368 V4 Z" fill={p.eAccent} />
            <path d="M368 18 H385 V33 H424 V47 H385 V64 H433 V78 H368 V18 Z" fill={p.wordmark} />
            <path d="M488 4 C506 4, 519 11, 524 23 L507 29 C503 21, 497 18, 488 18 C473 18, 465 27, 465 41 C465 55, 473 65, 489 65 C501 65, 509 59, 511 50 H488 V37 H528 V45 C528 67, 513 80, 488 80 C461 80, 447 64, 447 41 C447 18, 462 4, 488 4 Z" fill={p.wordmark} />
          </g>
          <g transform="translate(178, 286)">
            <line x1="2" y1="0" x2="72" y2="0" stroke={p.sky} strokeWidth="3" strokeLinecap="round" />
            <text
              x="264"
              y="8"
              textAnchor="middle"
              fill={p.subline}
              fontFamily="'Outfit', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="700"
              fontSize="26"
              letterSpacing="9"
            >
              AERIAL MEDIA
            </text>
            <line x1="456" y1="0" x2="528" y2="0" stroke={p.sky} strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* Hairline Vertical Divider */}
      <line x1="615" y1="54" x2="615" y2="246" stroke={p.cobalt} strokeWidth="2.5" opacity="0.7" />

      {/* Right Value & Contact Stack */}
      <g transform="translate(652, 86)">
        <text
          x="0"
          y="0"
          fill={p.sky}
          fontFamily="'Outfit', 'Helvetica Neue', Arial, sans-serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="2"
        >
          AERIAL PHOTOGRAPHY &amp; VIDEOGRAPHY
        </text>
        <text
          x="0"
          y="50"
          fill={textPrimary}
          fontFamily="'Outfit', 'Helvetica Neue', Arial, sans-serif"
          fontWeight="700"
          fontSize="35"
          letterSpacing="0.5"
        >
          nutmegaerialmedia.com
        </text>
        <text
          x="0"
          y="96"
          fill={textMuted}
          fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
          fontWeight="500"
          fontSize="20"
          letterSpacing="1.5"
        >
          FAA Certified  •  Fully Insured  •  Perspective Elevated
        </text>
      </g>
    </svg>
  );
};

export interface BusinessCardData {
  ownerName: string;
  ownerTitle: string;
  credentials: string;
  website: string;
  email: string;
  phone: string;
  tagline: string;
}

interface BusinessCardSvgProps {
  side: 'front' | 'back';
  theme?: 'dark' | 'light';
  showGuides?: boolean;
  data: BusinessCardData;
  svgRef?: React.Ref<SVGSVGElement>;
  className?: string;
}

export const BusinessCardSvg: React.FC<BusinessCardSvgProps> = ({
  side,
  theme = 'dark',
  showGuides = true,
  data,
  svgRef,
  className = 'w-full h-auto',
}) => {
  const headerLogoUrl = useTransparentHeaderLogo();
  const isDark = theme === 'dark';
  const bg = isDark ? '#090B0E' : '#FFFFFF';
  const surfaceAccent = isDark ? '#11151B' : '#F8FAFC';
  const textPrimary = isDark ? '#F8FAFC' : '#0F172A';
  const textMuted = isDark ? '#94A3B8' : '#475569';
  const ruleColor = isDark ? '#1E293B' : '#CBD5E1';
  const variant: LogoVariant = isDark ? 'dark' : 'light';
  const p = getLogoPalette(variant);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1125 675"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Business Card ${side} — Nutmeg Aerial Media`}
    >
      <rect width="1125" height="675" fill={bg} />
      <rect x="0" y="655" width="1125" height="20" fill={p.cobalt} opacity="0.65" />

      {side === 'front' ? (
        <g>
          <rect
            x="64"
            y="64"
            width="997"
            height="547"
            rx="12"
            fill={surfaceAccent}
            stroke={ruleColor}
            strokeWidth="1.5"
          />

          {isDark ? (
            <image
              href={headerLogoUrl}
              x="195"
              y="112"
              width="735"
              height="395"
              preserveAspectRatio="xMidYMid meet"
            />
          ) : (
            <g transform="translate(215, 118) scale(0.84)">
              <path
                d="M352 126 C210 128, 108 168, 92 222 C78 272, 144 316, 240 326 C158 308, 122 268, 134 222 C148 172, 232 138, 352 126 Z"
                fill={p.sky}
              />
              <path
                d="M354 134 C228 138, 146 174, 134 220 C124 258, 162 292, 218 308 C174 286, 154 256, 162 222 C172 180, 242 146, 354 134 Z"
                fill={p.cobalt}
              />
              <g transform="translate(342, 42)">
                <ellipse cx="44" cy="40" rx="34" ry="8.5" stroke={p.sky} strokeWidth="2.5" />
                <ellipse cx="144" cy="30" rx="32" ry="8" stroke={p.sky} strokeWidth="2.5" />
                <ellipse cx="56" cy="84" rx="36" ry="9" stroke={p.sky} strokeWidth="2.5" />
                <ellipse cx="188" cy="60" rx="34" ry="8.5" stroke={p.sky} strokeWidth="2.5" />
                <path d="M84 94 L76 116 M124 92 L134 114 M64 118 L142 114" stroke={p.droneBody} strokeWidth="3.8" strokeLinecap="round" />
                <path d="M98 64 L48 50 L44 40" stroke={p.droneBody} strokeWidth="7" strokeLinecap="round" />
                <rect x="38" y="38" width="12" height="14" rx="3" fill={p.droneBody} />
                <path d="M128 60 L144 42 L144 30" stroke={p.droneBody} strokeWidth="6.5" strokeLinecap="round" />
                <rect x="138" y="28" width="12" height="14" rx="3" fill={p.droneBody} />
                <path d="M96 74 L60 92 L56 84" stroke={p.droneBody} strokeWidth="8" strokeLinecap="round" />
                <rect x="50" y="82" width="13" height="16" rx="3.5" fill={p.droneBody} />
                <path d="M140 68 L184 68 L188 60" stroke={p.droneBody} strokeWidth="7.5" strokeLinecap="round" />
                <rect x="181" y="58" width="13" height="16" rx="3.5" fill={p.droneBody} />
                <path
                  d="M78 68 C82 48, 108 42, 134 46 C154 49, 164 60, 160 76 C156 90, 134 98, 104 94 C84 91, 74 82, 78 68 Z"
                  fill={p.droneBody}
                />
                <circle cx="132" cy="82" r="15" fill={p.droneDetail} stroke={p.droneBody} strokeWidth="2.5" />
                <circle cx="132" cy="82" r="9.5" stroke={p.sky} strokeWidth="2.5" />
                <circle cx="132" cy="82" r="4" fill={p.sky} />
              </g>
              <g transform="translate(178, 176)">
                <path d="M0 78 V4 H18 L54 52 V4 H70 V78 H53 L16 28 V78 H0 Z" fill={p.wordmark} />
                <path d="M90 4 H107 V48 C107 60, 114 65, 126 65 C138 65, 145 60, 145 48 V4 H162 V49 C162 69, 149 80, 126 80 C103 80, 90 69, 90 49 V4 Z" fill={p.wordmark} />
                <path d="M178 4 H246 V18 H220 V78 H204 V18 H178 V4 Z" fill={p.wordmark} />
                <path d="M262 78 V4 H282 L305 46 L328 4 H348 V78 H332 V29 L311 68 H299 L278 29 V78 H262 Z" fill={p.wordmark} />
                <path d="M368 4 H432 V18 H368 V4 Z" fill={p.eAccent} />
                <path d="M368 18 H385 V33 H424 V47 H385 V64 H433 V78 H368 V18 Z" fill={p.wordmark} />
                <path d="M488 4 C506 4, 519 11, 524 23 L507 29 C503 21, 497 18, 488 18 C473 18, 465 27, 465 41 C465 55, 473 65, 489 65 C501 65, 509 59, 511 50 H488 V37 H528 V45 C528 67, 513 80, 488 80 C461 80, 447 64, 447 41 C447 18, 462 4, 488 4 Z" fill={p.wordmark} />
              </g>
              <g transform="translate(178, 286)">
                <line x1="2" y1="0" x2="72" y2="0" stroke={p.sky} strokeWidth="3" strokeLinecap="round" />
                <text
                  x="264"
                  y="8"
                  textAnchor="middle"
                  fill={p.subline}
                  fontFamily="'Outfit', 'Helvetica Neue', Arial, sans-serif"
                  fontWeight="700"
                  fontSize="26"
                  letterSpacing="9"
                >
                  AERIAL MEDIA
                </text>
                <line x1="456" y1="0" x2="528" y2="0" stroke={p.sky} strokeWidth="3" strokeLinecap="round" />
              </g>
              <text
                x="442"
                y="334"
                textAnchor="middle"
                fill={p.tagline}
                fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
                fontWeight="500"
                fontSize="16"
                letterSpacing="10.5"
              >
                {data.tagline.toUpperCase()}
              </text>
            </g>
          )}

          <text
            x="562.5"
            y="562"
            textAnchor="middle"
            fill={textMuted}
            fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
            fontWeight="600"
            fontSize="20"
            letterSpacing="3"
          >
            {data.website}
          </text>
        </g>
      ) : (
        /* BACK SIDE */
        <g>
          <g transform="translate(88, 108)">
            <text
              x="0"
              y="34"
              fill={p.sky}
              fontFamily="'Outfit', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="700"
              fontSize="36"
              letterSpacing="1.5"
            >
              {data.ownerName.toUpperCase()}
            </text>
            <text
              x="0"
              y="74"
              fill={textPrimary}
              fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="600"
              fontSize="20"
            >
              {data.ownerTitle}
            </text>
            <text
              x="0"
              y="106"
              fill={textMuted}
              fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="500"
              fontSize="18"
            >
              {data.credentials}
            </text>

            <line x1="0" y1="152" x2="360" y2="152" stroke={ruleColor} strokeWidth="2" />

            <g transform="translate(0, 206)">
              <circle cx="12" cy="-7" r="10" stroke={p.sky} strokeWidth="2" />
              <ellipse cx="12" cy="-7" rx="4.5" ry="10" stroke={p.sky} strokeWidth="1.5" />
              <line x1="2" y1="-7" x2="22" y2="-7" stroke={p.sky} strokeWidth="1.5" />
              <text
                x="36"
                y="0"
                fill={textPrimary}
                fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
                fontWeight="600"
                fontSize="21"
              >
                {data.website}
              </text>

              <rect x="2" y="34" width="20" height="15" rx="2" stroke={p.sky} strokeWidth="2" />
              <path d="M2 36 L12 44 L22 36" stroke={p.sky} strokeWidth="1.8" />
              <text
                x="36"
                y="48"
                fill={textPrimary}
                fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
                fontWeight="500"
                fontSize="20"
              >
                {data.email}
              </text>

              {data.phone.trim() && (
                <>
                  <path
                    d="M6 76 C6 76, 4 82, 8 88 C12 94, 18 96, 18 96 L21 91 L16 88 L14 90 C11 88, 10 85, 12 82 L14 80 L11 75 Z"
                    stroke={p.sky}
                    strokeWidth="2"
                    fill="none"
                  />
                  <text
                    x="36"
                    y="93"
                    fill={textPrimary}
                    fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
                    fontWeight="500"
                    fontSize="20"
                  >
                    {data.phone}
                  </text>
                </>
              )}
            </g>

            <text
              x="0"
              y="452"
              fill={p.sky}
              fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="600"
              fontSize="16"
              letterSpacing="5.5"
            >
              {data.tagline.toUpperCase()}
            </text>
          </g>

          <line x1="518" y1="104" x2="518" y2="570" stroke={ruleColor} strokeWidth="2" />

          <g transform="translate(562, 114)">
            <text
              x="0"
              y="26"
              fill={p.sky}
              fontFamily="'Outfit', 'Helvetica Neue', Arial, sans-serif"
              fontWeight="700"
              fontSize="21"
              letterSpacing="1.8"
            >
              AERIAL PHOTOGRAPHY &amp; VIDEOGRAPHY
            </text>

            <line x1="0" y1="52" x2="465" y2="52" stroke={p.cobalt} strokeWidth="2.5" opacity="0.85" />

            <g transform="translate(0, 104)" fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif" fontSize="21" fontWeight="500" fill={textPrimary}>
              <text x="0" y="0">Private Homes &amp; Estates</text>
              <text x="0" y="54">Residential &amp; Commercial Real Estate</text>
              <text x="0" y="108">Golf Courses · Ski Resorts · Recreation</text>
              <text x="0" y="162">Property &amp; Roof Inspections</text>
              <text x="0" y="216">Construction Progress · Agriculture</text>
              <text x="0" y="270">Special Events · Promotional Media</text>
            </g>

            <text
              x="0"
              y="446"
              fill={textMuted}
              fontFamily="'JetBrains Mono', monospace"
              fontSize="15"
              letterSpacing="1"
            >
              4K CINEMA  •  48MP RAW STILLS
            </text>
          </g>
        </g>
      )}

      {showGuides && (
        <g pointerEvents="none">
          <rect
            x="37.5"
            y="37.5"
            width="1050"
            height="600"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeDasharray="8 6"
            opacity="0.55"
          />
          <path
            d="M37.5 10 V30 M10 37.5 H30 M1087.5 10 V30 M1095 37.5 H1115 M37.5 645 V665 M10 637.5 H30 M1087.5 645 V665 M1095 637.5 H1115"
            stroke="#38BDF8"
            strokeWidth="2"
            opacity="0.8"
          />
        </g>
      )}
    </svg>
  );
};
