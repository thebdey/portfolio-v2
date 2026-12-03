import { useState, type CSSProperties } from 'react'
import { STRIPE_BACKGROUNDS, TAPE_BACKGROUNDS } from '../data/patterns'

interface PolaroidProps {
  label: string
  caption: string
  src?: string
  alt?: string
  theme: 'teal' | 'pink'
  rotate: number
  tapeRotate: number
  /** CSS aspect-ratio for the photo window. Defaults to the tall polaroid shape. */
  aspect?: string
  className?: string
  style?: CSSProperties
}

/** Taped polaroid frame used in the introduction strip. */
export function Polaroid({
  label,
  caption,
  src,
  alt,
  theme,
  rotate,
  tapeRotate,
  aspect = '43 / 50',
  className,
  style,
}: PolaroidProps) {
  const stripe = STRIPE_BACKGROUNDS[theme]
  const tape = TAPE_BACKGROUNDS[theme]
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  return (
    <div
      className={`polaroid-wrapper relative w-full ${className ?? ''}`}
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
          className="relative flex w-full items-center justify-center overflow-hidden border-2 border-[#2A1D1A] text-[9px] font-bold uppercase tracking-[0.18em] sm:text-[11px]"
          style={{
            aspectRatio: aspect,
            background: stripe.background,
            color: stripe.textColor,
          }}
        >
          {showImage ? (
            <img
              src={src}
              alt={alt ?? caption}
              onError={() => setFailed(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <span role="img" aria-label={`Placeholder for ${caption}`}>
              {label}
            </span>
          )}
        </div>
        <div className="font-hand mt-2 text-[16px] font-medium leading-none text-[#2A1D1A] sm:text-[19px]">
          {caption}
        </div>
      </div>
    </div>
  )
}
