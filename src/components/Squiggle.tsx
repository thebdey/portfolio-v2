interface SquiggleProps {
  width?: number
  height?: number
  color?: string
  strokeWidth?: number
  className?: string
}

/** Hand-drawn underline used beneath the editorial section headings. */
export function Squiggle({
  width = 300,
  height = 18,
  color = '#D9457F',
  strokeWidth = 5,
  className,
}: SquiggleProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 300 18"
      aria-hidden="true"
      className={className}
      style={{ display: 'block' }}
    >
      <path
        d="M3 10 C22 1 38 17 60 9 S98 1 120 10 S158 17 180 9 S218 2 240 10 S278 15 297 8"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  )
}
