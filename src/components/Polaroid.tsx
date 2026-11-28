import type { CSSProperties } from 'react'
import { STRIPE_BACKGROUNDS, TAPE_BACKGROUNDS } from '../data/patterns'

interface PolaroidProps {
  label: string
  caption: string
  theme: 'teal' | 'pink'
  rotate: number
  tapeRotate: number
  className?: string
  style?: CSSProperties
}

/** Taped polaroid frame used in the introduction strip. */
export function Polaroid({
  label,
  caption,
  theme,
  rotate,
  tapeRotate,
  className,
  style,
}: PolaroidProps) {
  const stripe = STRIPE_BACKGROUNDS[theme]
  const tape = TAPE_BACKGROUNDS[theme]

  return (
    <div
      className={`polaroid-wrapper relative w-full max-w-[184px] ${className ?? ''}`}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    >
      <div
        aria-hidden="true"
        className="absolute -top-3 left-1/2 z-[2] -ml-[35px] h-5 w-[70px]"
        style={{
          background: tape,
          transform: `rotate(${tapeRotate}deg)`,
        }}
      />

      <div className="polaroid-frame box-border bg-[#FBF4E0] px-2.5 pb-3 pt-2.5">
        <div
          role="img"
          aria-label={`Placeholder for ${caption}`}
          className="flex aspect-[43/50] w-full items-center justify-center border-2 border-[#2A1D1A] text-[9px] font-bold uppercase tracking-[0.18em] sm:text-[11px]"
          style={{
            background: stripe.background,
            color: stripe.textColor,
          }}
        >
          {label}
        </div>
        <div className="font-hand mt-2 text-[16px] font-medium leading-none text-[#2A1D1A] sm:text-[19px]">
          {caption}
        </div>
      </div>
    </div>
  )
}
