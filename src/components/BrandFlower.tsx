import type { CSSProperties } from 'react'

interface BrandFlowerProps {
  size?: number
  className?: string
  style?: CSSProperties
}

/** Editorial six-petal flower mark shared across navigation, hero, and footer. */
export function BrandFlower({ size = 28, className, style }: BrandFlowerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
      style={{ display: 'block', ...style }}
    >
      <g fill="#F2E5C6" stroke="#2A1D1A" strokeWidth="3.5" strokeLinejoin="round">
        <path d="M50 50 C 30 36, 32 10, 50 4 C 68 10, 70 36, 50 50 Z" />
        <path
          d="M50 50 C 30 36, 32 10, 50 4 C 68 10, 70 36, 50 50 Z"
          transform="rotate(120 50 50)"
        />
        <path
          d="M50 50 C 30 36, 32 10, 50 4 C 68 10, 70 36, 50 50 Z"
          transform="rotate(240 50 50)"
        />
      </g>
      <g fill="#D9457F" stroke="#2A1D1A" strokeWidth="3" strokeLinejoin="round">
        <path
          d="M50 50 C 40 44, 40 28, 50 22 C 60 28, 60 44, 50 50 Z"
          transform="rotate(60 50 50)"
        />
        <path
          d="M50 50 C 40 44, 40 28, 50 22 C 60 28, 60 44, 50 50 Z"
          transform="rotate(180 50 50)"
        />
        <path
          d="M50 50 C 40 44, 40 28, 50 22 C 60 28, 60 44, 50 50 Z"
          transform="rotate(300 50 50)"
        />
      </g>
      <circle cx="50" cy="50" r="5" fill="#2A1D1A" />
    </svg>
  )
}
