import React from 'react';

/**
 * Traditional Sri Lakshmi Venkateswara Swamy Namam, Shankh (Conch) & Chakra crest
 * inspired directly by the family's wedding card.
 */
export const VenkateswaraCrest: React.FC<{ className?: string }> = ({
  className = 'w-20 h-16',
}) => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Sri Venkateswara Swamy Emblem"
  >
    {/* Center Gopuram / Crown & Tirunamam */}
    <path
      d="M90 12 L98 28 L82 28 Z"
      fill="currentColor"
      opacity="0.88"
    />
    <path
      d="M78 30 H102 L106 42 H74 Z"
      stroke="currentColor"
      strokeWidth="2"
      fill="currentColor"
      fillOpacity="0.12"
    />
    {/* U-shaped Namam */}
    <path
      d="M66 46 C66 74, 72 90, 90 94 C108 90, 114 74, 114 46"
      stroke="currentColor"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    {/* Inner Srichurnam (vertical center tilak) */}
    <path
      d="M90 48 V86"
      stroke="#9E2A3B"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    {/* Ornate Lotus Base */}
    <path
      d="M60 98 Q90 110 120 98"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M72 104 Q90 114 108 104"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.7"
    />

    {/* Left: Shankh (Sacred Conch) */}
    <g transform="translate(18, 46)" stroke="currentColor" strokeWidth="1.8">
      <ellipse cx="18" cy="24" rx="13" ry="18" fill="currentColor" fillOpacity="0.08" />
      <path d="M18 6 C12 12, 12 34, 18 42" strokeLinecap="round" />
      <path d="M12 16 Q18 20 25 16" strokeLinecap="round" />
      <path d="M10 24 Q18 28 27 24" strokeLinecap="round" />
      <path d="M12 32 Q18 35 25 32" strokeLinecap="round" />
      <path d="M18 2 L15 6 H21 Z" fill="currentColor" />
    </g>

    {/* Right: Sudarshana Chakra */}
    <g transform="translate(124, 46)" stroke="currentColor" strokeWidth="1.8">
      <circle cx="20" cy="24" r="14" fill="currentColor" fillOpacity="0.08" />
      <circle cx="20" cy="24" r="5" />
      <path d="M20 6 V10 M20 38 V42 M2 24 H6 M34 24 H38" strokeLinecap="round" />
      <path d="M7 11 L10 14 M30 34 L33 37 M33 11 L30 14 M10 34 L7 37" strokeLinecap="round" />
    </g>
  </svg>
);

/**
 * Traditional Ganesha minimal line emblem for the opening invitation doors
 */
export const GaneshaDoorMotif: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Auspicious Ganesha Motif"
  >
    <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 3" opacity="0.65" />
    <path
      d="M40 16 C35 16 32 20 33 24 C25 26 21 33 23 40 C24 44 28 46 31 45 C32 50 35 55 41 58 C46 60 51 57 50 53 C49 50 45 51 43 49 C40 47 40 42 42 38 C46 37 52 38 55 34 C58 29 55 23 48 22 C47 18 44 16 40 16 Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path d="M36 22 L40 13 L44 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="35" cy="31" r="1.4" fill="currentColor" />
    <circle cx="45" cy="31" r="1.4" fill="currentColor" />
    <path d="M39 27 V31" stroke="#9E2A3B" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/**
 * Traditional Indian Wedding Procession (Palki & Groom on Horse) inspired by the right page of the card
 */
export const WeddingProcessionMotif: React.FC<{ className?: string }> = ({
  className = 'w-64 h-20',
}) => (
  <svg
    viewBox="0 0 320 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Traditional Indian Wedding Procession"
  >
    {/* Ground scroll */}
    <path d="M16 78 H304" stroke="currentColor" strokeWidth="1.3" opacity="0.45" />
    {/* Umbrella Bearer Left */}
    <circle cx="44" cy="40" r="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M44 44 V64 M38 52 L44 48 L50 52 M40 64 L38 77 M48 64 L50 77" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M28 30 Q44 16 60 30 Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.08" />
    <path d="M44 30 V54" stroke="currentColor" strokeWidth="1.3" />

    {/* Palki / Palanquin */}
    <path d="M72 52 H170" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M96 34 C104 22, 138 22, 146 34 L150 52 H92 Z" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.08" />
    <path d="M106 34 Q121 44 136 34" stroke="currentColor" strokeWidth="1.2" />
    {/* Palki Bearers */}
    <circle cx="80" cy="42" r="3.8" stroke="currentColor" strokeWidth="1.4" />
    <path d="M80 46 V64 M76 64 L74 77 M84 64 L86 77" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="162" cy="42" r="3.8" stroke="currentColor" strokeWidth="1.4" />
    <path d="M162 46 V64 M158 64 L156 77 M166 64 L168 77" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />

    {/* Groom on Horse */}
    <path
      d="M206 54 Q224 46 244 54 L250 66 L246 77 M238 66 L236 77 M214 66 L212 77 M206 66 L202 77"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M242 52 L252 38 L258 42 L250 56" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    {/* Groom */}
    <circle cx="226" cy="34" r="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M222 30 Q226 24 230 30" stroke="currentColor" strokeWidth="1.6" />
    <path d="M226 38 V52 M220 44 L234 44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />

    {/* Shehnai / Trumpet Musician Right */}
    <circle cx="278" cy="40" r="3.8" stroke="currentColor" strokeWidth="1.4" />
    <path d="M278 44 V64 M274 64 L272 77 M282 64 L284 77" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M282 44 L298 36 L301 41 L282 47" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.1" />
  </svg>
);

/**
 * Soft blush-lilac peony watercolor floral corner accent matching the card's top-right flower
 */
export const PeonyCorner: React.FC<{ className?: string; flip?: boolean }> = ({
  className = 'w-28 h-28',
  flip = false,
}) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${flip ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    {/* Leaves */}
    <path d="M18 32 C34 14, 58 18, 62 38 C46 46, 26 42, 18 32 Z" fill="#9BB095" fillOpacity="0.55" />
    <path d="M88 76 C104 64, 124 72, 126 92 C108 98, 92 90, 88 76 Z" fill="#8FA58A" fillOpacity="0.5" />
    <path d="M26 76 C16 92, 22 112, 42 114 C48 96, 42 82, 26 76 Z" fill="#A3B89D" fillOpacity="0.5" />
    {/* Large Peony 1 */}
    <g transform="translate(56, 48)">
      <circle cx="0" cy="0" r="24" fill="#E6D2DB" />
      <circle cx="-8" cy="-6" r="14" fill="#F2E4EB" />
      <circle cx="9" cy="-4" r="13" fill="#DEC4D2" />
      <circle cx="0" cy="8" r="13" fill="#EBD7E1" />
      <circle cx="0" cy="0" r="7" fill="#C99EB4" fillOpacity="0.65" />
      <path d="M-12 -2 Q0 -14 12 -2" stroke="#9B6E84" strokeWidth="0.9" opacity="0.6" />
      <path d="M-10 6 Q0 14 10 6" stroke="#9B6E84" strokeWidth="0.9" opacity="0.6" />
    </g>
    {/* Smaller Peony 2 */}
    <g transform="translate(94, 40)">
      <circle cx="0" cy="0" r="16" fill="#E8D7DF" />
      <circle cx="-4" cy="-4" r="9" fill="#F5EBF0" />
      <circle cx="5" cy="3" r="8" fill="#D9BDCB" />
      <circle cx="0" cy="0" r="4" fill="#B987A0" fillOpacity="0.65" />
    </g>
  </svg>
);

export const OrnateDivider: React.FC<{ className?: string }> = ({
  className = 'w-44 h-6',
}) => (
  <svg
    viewBox="0 0 220 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M8 14 H86 M134 14 H212" stroke="currentColor" strokeWidth="1" opacity="0.45" />
    <path
      d="M94 14 C100 6, 106 6, 110 14 C114 6, 120 6, 126 14 C120 22, 114 22, 110 14 C106 22, 100 22, 94 14 Z"
      stroke="currentColor"
      strokeWidth="1.3"
      fill="currentColor"
      fillOpacity="0.15"
    />
    <circle cx="110" cy="14" r="2.2" fill="currentColor" />
  </svg>
);
