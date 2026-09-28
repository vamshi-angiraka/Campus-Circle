// Minimal hand-rolled icon set (no external icon library dependency).
// All icons inherit color via currentColor and accept standard SVG props.

const base = { fill: 'none', xmlns: 'http://www.w3.org/2000/svg' };

export const CheckIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CheckCircleIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
    <path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const XIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ChevronLeftIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronRightIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const EyeIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const EyeOffIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.24 4.24M9.36 5.3A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a17.9 17.9 0 0 1-3.22 4.19M6.6 6.6C4.2 8.1 2 12 2 12s3.5 7 10 7c1.2 0 2.3-.2 3.32-.6"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ShieldCheckIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M9 12.5l2 2 4-4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const AlertTriangleIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M12 3.5 21.5 20h-19L12 3.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M12 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const InfoIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
    <path d="M12 11v5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const UploadCloudIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M7 18a4.5 4.5 0 0 1-1-8.9A5.5 5.5 0 0 1 16.8 7a4 4 0 0 1 .7 7.9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 12v7m0-7 3 3m-3-3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CameraIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="12" cy="13.5" r="3.2" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const ImageIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
    <circle cx="8.5" cy="9.5" r="1.5" stroke="currentColor" strokeWidth="2" />
    <path d="M21 16l-5.5-5.5L4 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LockIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="2" />
    <path d="M8 11V7a4 4 0 1 1 8 0v4" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const ArrowRightIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MenuIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ShoppingBagIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M6 8h12l-1 12H7L6 8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const DollarIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M12 3v18M17 7.5c0-1.9-2-3-5-3s-5 1.2-5 3 2 2.7 5 3.2 5 1.4 5 3.3-2 3-5 3-5-1.1-5-3"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const RepeatIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M4 7h13l-3-3m3 3-3 3M20 17H7l3 3m-3-3 3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SwapIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M7 4v13m0 0-3-3m3 3 3-3M17 20V7m0 0 3 3m-3-3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const UserPlusIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="2" />
    <path d="M3.5 20a5.8 5.8 0 0 1 11 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M18 8v5m2.5-2.5H15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const CompassIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
    <path d="M15 9l-2 6-6 2 2-6 6-2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const MessageIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M4 5h16v11H9l-5 4V5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const HandshakeIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="m3 12 4-4 4 3 3-3 7 4-3 3-2.5-1.5L11 18l-4-3-4 1v-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const StarIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 3.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const FlagIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M5 21V4m0 0h13l-2.5 4L18 12H5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const UserXIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="2" />
    <path d="M3.5 20a5.8 5.8 0 0 1 11 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M16.5 9.5l4 4m0-4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const IdCardIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
    <circle cx="8.5" cy="12" r="2" stroke="currentColor" strokeWidth="2" />
    <path d="M13.5 10.5h5M13.5 13.5h5M6 16.5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const GridIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const BellIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M6 10a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5h-15S6 14 6 10Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M10 18.5a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const HeartIcon = ({ filled, ...props }) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path
      d="M12 20.5s-7.5-4.6-9.8-9.2C.6 7.7 2.4 4.5 5.7 4A4.9 4.9 0 0 1 12 6.6 4.9 4.9 0 0 1 18.3 4c3.3.5 5.1 3.7 3.5 7.3-2.3 4.6-9.8 9.2-9.8 9.2Z"
      stroke="currentColor" strokeWidth="2" strokeLinejoin="round"
      fill={filled ? 'currentColor' : 'none'}
    />
  </svg>
);

export const SearchIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2" />
    <path d="M20 20l-4.5-4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PlusIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const MapPinIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const ClockIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
    <path d="M12 7v5.5l3.5 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const BookmarkIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M6 3.5h12v17l-6-4-6 4v-17Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const BoltIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M13 3 5 13.5h5.5L11 21l8-11h-5.5L13 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const TagIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M11.5 3.5H5a1.5 1.5 0 0 0-1.5 1.5v6.5a1.5 1.5 0 0 0 .44 1.06l9 9a1.5 1.5 0 0 0 2.12 0l6.5-6.5a1.5 1.5 0 0 0 0-2.12l-9-9a1.5 1.5 0 0 0-1.06-.44Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="8.2" cy="8.2" r="1.4" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const LogOutIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SettingsIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="2" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.65 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.1.35.53.63 1 .63H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1.37Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const LayersIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M12 3 3 8l9 5 9-5-9-5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M3 12l9 5 9-5M3 16l9 5 9-5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const BookIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <path d="M4 4.5C4 3.7 4.7 3 5.5 3H12v18H5.5A1.5 1.5 0 0 1 4 19.5v-15Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M20 4.5C20 3.7 19.3 3 18.5 3H12v18h6.5a1.5 1.5 0 0 0 1.5-1.5v-15Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const LaptopIcon = (props) => (
  <svg {...base} viewBox="0 0 24 24" {...props}>
    <rect x="4" y="4.5" width="16" height="10.5" rx="1.2" stroke="currentColor" strokeWidth="2" />
    <path d="M2 19.5h20l-2-3.5H4l-2 3.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);
