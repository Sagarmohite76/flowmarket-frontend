interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = '', size = 24 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={`text-indigo-300 ${className}`}
    >
      {/* Top-left node */}
      <rect x="2" y="3" width="7" height="7" rx="1.5" />
      {/* Top-right node */}
      <rect x="15" y="3" width="7" height="7" rx="1.5" />
      {/* Bottom-right node */}
      <rect x="15" y="14" width="7" height="7" rx="1.5" />
      {/* Connector lines */}
      <path
        d="M 9 6.5 H 11 V 17.5 H 15 M 11 6.5 H 15"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
