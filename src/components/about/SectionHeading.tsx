import { motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { noOrphan } from '../../lib/noOrphan'
import { Ring, Sparkle } from './Decorations'
import { EASE_OUT, fadeIn, type ReduceMotion } from './motion'

const SQUIGGLE_PATH =
  'M3 10 C22 1 38 17 60 9 S98 1 120 10 S158 17 180 9 S218 2 240 10 S278 15 297 8'

interface SectionHeadingProps {
  id: string
  title: string
  rotate: number
  reduceMotion: ReduceMotion
  underline?: 'squiggle' | 'dashes' | 'none'
  underlineWidth?: number
  subtitle?: string
  subtitleSize?: number
  sparkle?: { side: 'left' | 'right'; size?: number; top?: number }
  ring?: { side: 'left' | 'right'; size?: number; top?: number }
}

/**
 * Editorial section heading shared by every About section: Caveat title,
 * hand-drawn underline, and a small floating decoration on either side.
 */
export function SectionHeading({
  id,
  title,
  rotate,
  reduceMotion,
  underline = 'none',
  underlineWidth = 240,
  subtitle,
  subtitleSize = 26,
  sparkle,
  ring,
}: SectionHeadingProps) {
  return (
    <div className="relative flex flex-col items-center text-center">
      {sparkle && (
        <Sparkle
          size={sparkle.size ?? 30}
          className={`pointer-events-none absolute ${
            sparkle.side === 'left'
              ? 'left-0 sm:left-[-52px]'
              : 'right-0 sm:right-[-48px]'
          }`}
          style={{ top: sparkle.top ?? 2 } as CSSProperties}
          reduceMotion={reduceMotion}
          twinkle
        />
      )}
      {ring && (
        <Ring
          size={ring.size ?? 24}
          className={`pointer-events-none absolute ${
            ring.side === 'left'
              ? 'left-1 sm:left-[-44px]'
              : 'right-1 sm:right-[-40px]'
          }`}
          style={{ top: ring.top ?? -6 } as CSSProperties}
          reduceMotion={reduceMotion}
          float
        />
      )}

      <motion.h2
        id={id}
        data-nav-anchor
        {...fadeIn(reduceMotion, 0, 0.5)}
        className="font-hand m-0 text-[clamp(38px,9.5vw,60px)] font-bold leading-none text-[#2A1D1A]"
      >
        <span className="inline-block" style={{ transform: `rotate(${rotate}deg)` }}>
          {noOrphan(title)}
        </span>
      </motion.h2>

      {underline === 'squiggle' && (
        <motion.svg
          aria-hidden="true"
          width={underlineWidth}
          height={18}
          viewBox="0 0 300 18"
          className="mt-2 h-auto w-[min(240px,72vw)]"
        >
          <motion.path
            d={SQUIGGLE_PATH}
            fill="none"
            stroke="#D9457F"
            strokeWidth={5}
            strokeLinecap="round"
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={reduceMotion ? undefined : { pathLength: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          />
        </motion.svg>
      )}

      {underline === 'dashes' && (
        <motion.div
          aria-hidden="true"
          className="mt-3 h-[7px] w-[120px] opacity-[0.55]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #2A1D1A 0, #2A1D1A 8px, transparent 8px, transparent 15px)',
          }}
          animate={
            reduceMotion
              ? undefined
              : { backgroundPositionX: [0, 15], transition: { duration: 2.4, repeat: Infinity, ease: 'linear' } }
          }
        />
      )}

      {subtitle && (
        <motion.p
          {...fadeIn(reduceMotion, 0.08, 0.5)}
          className="font-hand mt-3 max-w-[520px] font-medium leading-[1.2] text-[#2A1D1A] [text-wrap:balance]"
          style={{ fontSize: `clamp(21px, 5.2vw, ${subtitleSize}px)` }}
        >
          {noOrphan(subtitle)}
        </motion.p>
      )}
    </div>
  )
}
