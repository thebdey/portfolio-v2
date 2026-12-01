import { motion } from 'motion/react'
import type { CSSProperties } from 'react'
import type { ReduceMotion } from './motion'
import { EASE_OUT } from './motion'

interface SparkleProps {
  size?: number
  color?: string
  className?: string
  style?: CSSProperties
  reduceMotion?: ReduceMotion
  twinkle?: boolean
}

/** Four-point marker drawn in the same hand as the Portfolio ID card marks. */
export function Sparkle({
  size = 30,
  color = '#D9457F',
  className,
  style,
  reduceMotion,
  twinkle,
}: SparkleProps) {
  const path = (
    <path
      d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z"
      fill={color}
      stroke="#2A1D1A"
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  )

  if (twinkle && !reduceMotion) {
    return (
      <motion.svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        className={className}
        style={style}
        animate={{ opacity: [0.65, 1, 0.65], scale: [0.9, 1.08, 0.9] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {path}
      </motion.svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      style={style}
    >
      {path}
    </svg>
  )
}

interface RingProps {
  size?: number
  className?: string
  style?: CSSProperties
  reduceMotion?: ReduceMotion
  float?: boolean
}

export function Ring({
  size = 22,
  className,
  style,
  reduceMotion,
  float,
}: RingProps) {
  const circle = (
    <circle cx="11" cy="11" r="7" fill="none" stroke="#3E93A5" strokeWidth={3} />
  )

  if (float && !reduceMotion) {
    return (
      <motion.svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 22 22"
        className={className}
        style={style}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {circle}
      </motion.svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 22 22"
      className={className}
      style={style}
    >
      {circle}
    </svg>
  )
}

/** The cream camera tile tucked into the MOSVY sentence. */
export function CameraTile() {
  return (
    <span
      aria-hidden="true"
      data-camera-tile
      className="mx-1 mb-[3px] inline-flex h-[26px] w-[26px] -rotate-6 items-center justify-center border-2 border-[#2A1D1A] bg-[#F2E5C6] shadow-[2px_2px_0_#2A1D1A]"
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#2A1D1A"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <circle cx="12" cy="13" r="3.5" />
      </svg>
    </span>
  )
}

/** Short hand-drawn arrow that points from the note back to the ID card. */
export function ArrowToCard({
  className,
  color = '#2A1D1A',
  reduceMotion,
}: {
  className?: string
  color?: string
  reduceMotion: ReduceMotion
}) {
  const draw = {
    strokeDasharray: 120,
    strokeDashoffset: 120,
  }
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 84 44"
      className={className}
      style={{ overflow: 'visible' }}
    >
      <motion.path
        d="M80 8 C56 2 30 12 9 34"
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        initial={reduceMotion ? false : draw}
        whileInView={reduceMotion ? undefined : { strokeDashoffset: 0 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      />
      <motion.path
        d="M10 17 L8 35 L26 31"
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? false : { pathLength: 0 }}
        whileInView={reduceMotion ? undefined : { pathLength: 1 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.45, delay: 0.35, ease: EASE_OUT }}
      />
    </motion.svg>
  )
}
