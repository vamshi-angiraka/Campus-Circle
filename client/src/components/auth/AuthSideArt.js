// Original decorative illustration (no stock photography of real people) —
// stands in for the design spec's campus-life visual on the auth split panel.
export default function AuthSideArt() {
  return (
    <svg viewBox="0 0 420 420" role="presentation" aria-hidden="true">
      <defs>
        <linearGradient id="cc-art-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b6df0" />
          <stop offset="100%" stopColor="#7c5cfc" />
        </linearGradient>
        <linearGradient id="cc-art-b" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#16a673" />
          <stop offset="100%" stopColor="#4c8dff" />
        </linearGradient>
      </defs>
      <circle cx="210" cy="210" r="168" fill="url(#cc-art-a)" opacity="0.12" />
      <circle cx="150" cy="150" r="4" fill="#7fb0ff" opacity="0.8" />
      <circle cx="300" cy="120" r="3" fill="#6fe3b4" opacity="0.8" />
      <circle cx="320" cy="290" r="4" fill="#f0883e" opacity="0.7" />
      {/* stacked books */}
      <g transform="translate(95,235)">
        <rect x="0" y="40" width="150" height="20" rx="4" fill="url(#cc-art-b)" />
        <rect x="10" y="18" width="130" height="20" rx="4" fill="#4c8dff" />
        <rect x="0" y="-4" width="150" height="20" rx="4" fill="#7c5cfc" />
      </g>
      {/* graduation cap */}
      <g transform="translate(140,90)">
        <path d="M60 0 120 26 60 52 0 26 60 0Z" fill="#f4f6fb" />
        <path d="M30 34v26c0 8 13 14 30 14s30-6 30-14V34" stroke="#f4f6fb" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="118" cy="30" r="4" fill="#f0883e" />
        <line x1="118" y1="30" x2="118" y2="60" stroke="#f0883e" strokeWidth="3" />
      </g>
      {/* calculator */}
      <g transform="translate(255,235)">
        <rect x="0" y="0" width="70" height="90" rx="10" fill="#0f1729" stroke="#4c8dff" strokeWidth="3" />
        <rect x="10" y="12" width="50" height="18" rx="3" fill="#16a673" opacity="0.5" />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={10 + (i % 3) * 18} y={40 + Math.floor(i / 3) * 16} width="12" height="10" rx="2" fill="#7fb0ff" opacity="0.55" />
        ))}
      </g>
      {/* backpack */}
      <g transform="translate(60,110)">
        <rect x="0" y="20" width="54" height="66" rx="16" fill="#16a673" opacity="0.85" />
        <rect x="14" y="0" width="26" height="26" rx="10" fill="#16a673" opacity="0.6" />
        <rect x="14" y="42" width="26" height="18" rx="6" fill="#0c1526" opacity="0.5" />
      </g>
    </svg>
  );
}
