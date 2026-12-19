interface LogoProps {
  size?: number;
  className?: string;
}

/**
 * Custom geometric PB monogram brand mark for Pavan Boga.
 * Shared across Navbar, Footer, and matched by /public/favicon.svg.
 */
const Logo = ({ size = 40, className = "" }: LogoProps) => {
  const gradId = `pb-gold-${size}`;
  const bgId = `pb-bg-${size}`;
  const emeraldId = `pb-em-${size}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#12271e" />
          <stop offset="55%" stopColor="#0a130f" />
          <stop offset="100%" stopColor="#050806" />
        </linearGradient>
        <linearGradient id={gradId} x1="12" y1="14" x2="38" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f5e2ad" />
          <stop offset="50%" stopColor="#d4af5f" />
          <stop offset="100%" stopColor="#aa863c" />
        </linearGradient>
        <linearGradient id={emeraldId} x1="33" y1="18" x2="52" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#0c7d59" />
        </linearGradient>
      </defs>

      {/* Architectural chamfered shield */}
      <path
        d="M16 4h32l12 12v32L48 60H16L4 48V16L16 4Z"
        fill={`url(#${bgId})`}
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Subtle inner hairline frame */}
      <path
        d="M18.5 8.5h27l10 10v27l-10 10h-27l-10-10v-27l10-10Z"
        stroke="#d4af5f"
        strokeOpacity="0.18"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Distinct geometric P (Antique Gold) */}
      <path
        d="M14.5 19H24c4.7 0 7.6 2.8 7.6 7s-2.9 7-7.6 7h-4.9v12h-4.6V19Zm4.6 4.1v5.8h4.5c2.1 0 3.4-1.1 3.4-2.9s-1.3-2.9-3.4-2.9h-4.5Z"
        fill={`url(#${gradId})`}
      />

      {/* Distinct geometric B (Emerald-Gold gradient, clear separation) */}
      <path
        d="M34.2 19h9.2c4.3 0 7 2.4 7 6.1 0 2.5-1.2 4.3-3.2 5.1 2.4.7 4 2.7 4 5.6 0 4.2-3 6.9-7.8 6.9h-9.2V19Zm4.5 3.9v5.4h4.1c2 0 3.1-1 3.1-2.7s-1.1-2.7-3.1-2.7h-4.1Zm0 9.1v6.8h4.6c2.2 0 3.4-1.2 3.4-3.4s-1.2-3.4-3.4-3.4h-4.6Z"
        fill={`url(#${emeraldId})`}
      />

      {/* Live accent dot */}
      <circle cx="50" cy="14" r="2.7" fill="#10b981" />
      <circle cx="50" cy="14" r="4.3" stroke="#10b981" strokeOpacity="0.35" strokeWidth="1" />
    </svg>
  );
};

export default Logo;
