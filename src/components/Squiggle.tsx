interface SquiggleProps {
  width?: number
  height?: number
  color?: string
  strokeWidth?: number
  className?: string
}

/** Hand-drawn underline used beneath the editorial section headings. */
export function Squiggle({
  width = 230,
  height = 16,
  color = '#D9457F',
  strokeWidth = 4,
  className,
}: SquiggleProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 230 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      style={{ display: 'block' }}
    >
      <path
        d="M3 9 C18 1 30 15 46 8 S74 1 90 9 S118 15 134 7 S164 2 180 9 S210 14 227 6"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
