// Original decorative illustration for the hero panel — no stock photography
// or real people, just an abstract campus/marketplace motif in brand colors.
export default function HeroArt() {
  return (
    <svg viewBox="0 0 480 400" role="presentation" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="cc-hero-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2e63eb" />
          <stop offset="100%" stopColor="#7c5cfc" />
        </linearGradient>
        <linearGradient id="cc-hero-b" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#16a673" />
          <stop offset="100%" stopColor="#4c8dff" />
        </linearGradient>
      </defs>
      <rect width="480" height="400" fill="#0a1226" />
      <circle cx="380" cy="70" r="120" fill="url(#cc-hero-a)" opacity="0.18" />
      <circle cx="70" cy="330" r="140" fill="url(#cc-hero-b)" opacity="0.14" />

      {/* central circle motif */}
      <circle cx="240" cy="200" r="118" fill="none" stroke="url(#cc-hero-a)" strokeWidth="1.5" opacity="0.4" />
      <circle cx="240" cy="200" r="86" fill="none" stroke="#4c8dff" strokeWidth="1" opacity="0.25" />

      {/* laptop */}
      <g transform="translate(150,150)">
        <rect x="0" y="0" width="120" height="76" rx="8" fill="#101c38" stroke="#4c8dff" strokeWidth="2.5" />
        <rect x="10" y="10" width="100" height="52" rx="3" fill="url(#cc-hero-a)" opacity="0.55" />
        <path d="M-14 82h148l10 18h-168l10-18Z" fill="#0c1526" stroke="#213258" strokeWidth="1.5" />
      </g>

      {/* stacked books bottom-left */}
      <g transform="translate(60,250)">
        <rect x="0" y="34" width="86" height="16" rx="3" fill="#16a673" />
        <rect x="8" y="16" width="70" height="16" rx="3" fill="#4c8dff" />
        <rect x="0" y="-2" width="86" height="16" rx="3" fill="#7c5cfc" />
      </g>

      {/* calculator bottom-right */}
      <g transform="translate(330,240)">
        <rect x="0" y="0" width="58" height="76" rx="8" fill="#0f1729" stroke="#f0883e" strokeWidth="2" />
        <rect x="8" y="10" width="42" height="14" rx="3" fill="#f0883e" opacity="0.4" />
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={8 + (i % 3) * 15} y={32 + Math.floor(i / 3) * 16} width="10" height="9" rx="2" fill="#f0b17e" opacity="0.55" />
        ))}
      </g>

      {/* graduation cap top */}
      <g transform="translate(190,60)">
        <path d="M50 0 100 20 50 40 0 20 50 0Z" fill="#f4f6fb" />
        <line x1="96" y1="24" x2="96" y2="48" stroke="#f0883e" strokeWidth="2.5" />
        <circle cx="96" cy="24" r="3" fill="#f0883e" />
      </g>

      {/* small floating dots */}
      <circle cx="90" cy="110" r="3.5" fill="#7fb0ff" />
      <circle cx="410" cy="180" r="3" fill="#6fe3b4" />
      <circle cx="380" cy="320" r="4" fill="#f0b17e" />
    </svg>
  );
}
