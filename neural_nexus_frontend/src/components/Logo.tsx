// NNS mark: navy square, white N, teal neural connection (Design System v1.0).
export function Logo({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={`rounded ${className}`}
      aria-hidden="true"
    >
      <rect width="100" height="100" fill="#0f172a" />
      <path d="M30 80 L30 20 L70 80 L70 20" stroke="#ffffff" strokeWidth="6" fill="none" />
      <line x1="30" y1="50" x2="70" y2="50" stroke="#14b8a6" strokeWidth="2.5" opacity="0.9" />
    </svg>
  );
}
