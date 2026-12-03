export function SunMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="14"
        cy="14"
        r="3.7"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <g
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      >
        <path d="M14 2v5" />
        <path d="M14 21v5" />
        <path d="M2 14h5" />
        <path d="M21 14h5" />
        <path d="m5.51 5.51 3.54 3.54" />
        <path d="m18.95 18.95 3.54 3.54" />
        <path d="m5.51 22.49 3.54-3.54" />
        <path d="m18.95 9.05 3.54-3.54" />
      </g>
    </svg>
  );
}
