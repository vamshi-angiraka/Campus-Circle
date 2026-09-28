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
