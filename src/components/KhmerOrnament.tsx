interface KhmerOrnamentProps {
  className?: string
}

/** Subtle corner ornament inspired by Khmer geometric carving motifs. */
export function KhmerOrnament({ className }: KhmerOrnamentProps) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      aria-hidden="true"
      className={className}
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 10 V2 H10" strokeWidth="2.2" />
        <path d="M2 18 V26 H10" strokeWidth="1.4" opacity="0.35" />
        <path d="M18 2 H26 V10" strokeWidth="1.4" opacity="0.35" />
        <path d="M7 7 L13 13 L7 19 L1 13 Z" strokeWidth="1.5" opacity="0.9" />
        <path d="M13 13 H22 M13 13 V22" strokeWidth="1.4" opacity="0.55" />
        <circle cx="22" cy="13" r="1.4" fill="currentColor" stroke="none" opacity="0.55" />
        <circle cx="13" cy="22" r="1.4" fill="currentColor" stroke="none" opacity="0.55" />
      </g>
    </svg>
  )
}
