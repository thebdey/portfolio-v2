import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

type BurstKind = 'flower' | 'sparkle' | 'ring' | 'plus' | 'dot'

interface Particle {
  id: number
  kind: BurstKind
  color: string
  size: number
  x: number
  y: number
  dx: number
  dy: number
  rotate: number
  duration: number
  delay: number
}

interface Burst {
  id: number
  particles: Particle[]
}

const COLORS = ['#D9457F', '#3E93A5', '#EBD42C', '#F2E5C6', '#2A1D1A']
const KINDS: BurstKind[] = ['flower', 'sparkle', 'ring', 'plus', 'dot']
const EASE_OUT = [0.22, 1, 0.36, 1] as const
const MAX_BURSTS = 5

function BurstShape({
  kind,
  color,
  size,
}: {
  kind: BurstKind
  color: string
  size: number
}) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    'aria-hidden': true,
  }

  if (kind === 'flower') {
    return (
      <svg {...shared}>
        <g transform="scale(0.24)">
          <g
            fill={color}
            stroke="#2A1D1A"
            strokeWidth="3.5"
            strokeLinejoin="round"
          >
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
          <g
            fill="#D9457F"
            stroke="#2A1D1A"
            strokeWidth="3"
            strokeLinejoin="round"
          >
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
        </g>
      </svg>
    )
  }

  if (kind === 'sparkle') {
    return (
      <svg {...shared}>
        <path
          d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z"
          fill={color}
          stroke="#2A1D1A"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (kind === 'ring') {
    return (
      <svg {...shared}>
        <circle cx="12" cy="12" r="8" fill="none" stroke={color} strokeWidth="3.4" />
      </svg>
    )
  }

  if (kind === 'plus') {
    return (
      <svg {...shared}>
        <path
          d="M12 3 V21 M3 12 H21"
          stroke={color}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  return (
    <svg {...shared}>
      <circle cx="12" cy="12" r="6" fill={color} stroke="#2A1D1A" strokeWidth="1.4" />
    </svg>
  )
}

function createParticles(x: number, y: number): Particle[] {
  const count = 10

  return Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * 2 * index) / count + Math.random() * 0.6
    const distance = 48 + Math.random() * 72

    return {
      id: index,
      kind: KINDS[Math.floor(Math.random() * KINDS.length)],
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 10 + Math.round(Math.random() * 12),
      x,
      y,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance - 8,
      rotate: -120 + Math.random() * 240,
      duration: 0.62 + Math.random() * 0.3,
      delay: Math.random() * 0.06,
    }
  })
}

/**
 * Page-wide click feedback: a small burst of flowers, sparkles, and rings that
 * flies out from the pointer and fades. Purely decorative, so it respects
 * reduced motion, caps how many bursts stack up, and never blocks a click.
 */
export function ClickBurst() {
  const reduceMotion = useReducedMotion()
  const [bursts, setBursts] = useState<Burst[]>([])
  const nextId = useRef(0)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const activeTimers = timers.current
    return () => {
      activeTimers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  useEffect(() => {
    if (reduceMotion) return

    const handleClick = (event: globalThis.MouseEvent) => {
      if (event.button !== 0) return

      let x = event.clientX
      let y = event.clientY

      // Keyboard-triggered clicks report 0,0, so burst from the element instead.
      if (event.detail === 0 && event.target instanceof Element) {
        const rect = event.target.getBoundingClientRect()
        x = rect.left + rect.width / 2
        y = rect.top + rect.height / 2
      }

      const id = nextId.current++
      const burst = { id, particles: createParticles(x, y) }

      setBursts((current) => [...current.slice(-(MAX_BURSTS - 1)), burst])

      const timer = window.setTimeout(() => {
        setBursts((current) => current.filter((item) => item.id !== id))
      }, 1100)
      timers.current.push(timer)
    }

    window.addEventListener('click', handleClick)
    return () => window.removeEventListener('click', handleClick)
  }, [reduceMotion])

  if (reduceMotion || bursts.length === 0) return null

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[400] overflow-visible"
    >
      {bursts.map((burst) => (
        <span key={burst.id} className="absolute inset-0 block">
          {burst.particles.map((particle) => (
            <motion.span
              key={particle.id}
              className="absolute block"
              style={{
                left: particle.x,
                top: particle.y,
                width: particle.size,
                height: particle.size,
                marginLeft: -particle.size / 2,
                marginTop: -particle.size / 2,
              }}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.2, rotate: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: particle.dx,
                y: particle.dy,
                scale: [0.3, 1.1, 1, 0.6],
                rotate: particle.rotate,
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                ease: EASE_OUT,
                times: [0, 0.12, 0.55, 1],
              }}
            >
              <BurstShape
                kind={particle.kind}
                color={particle.color}
                size={particle.size}
              />
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  )
}
