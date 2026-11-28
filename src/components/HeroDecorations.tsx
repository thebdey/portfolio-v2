import {
  motion,
  useReducedMotion,
  type TargetAndTransition,
  type Transition,
} from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { BrandFlower } from './BrandFlower'

interface FloatingMarkProps {
  className: string
  animate: TargetAndTransition
  transition: Transition
  initialRotate?: number
  children: ReactNode
}

/**
 * One decorative mark. Motion loops are disabled entirely for reduced-motion
 * users, leaving the composition exactly as it appears in the reference.
 */
export function FloatingMark({
  className,
  animate,
  transition,
  initialRotate,
  children,
}: FloatingMarkProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      initial={reduceMotion && initialRotate ? { rotate: initialRotate } : false}
      animate={reduceMotion ? undefined : animate}
      transition={transition}
      className={`pointer-events-none absolute select-none ${className}`}
    >
      {children}
    </motion.div>
  )
}

const FLOAT_DURATION = 8

/**
 * Hand-drawn oval nameplate surrounding the stable Khmer display name,
 * flanked by eight purely decorative marks with independent, subtle floating loops.
 */
export function HeroNameplate() {
  const reduceMotion = useReducedMotion()
  const [fontReady, setFontReady] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    let cancelled = false

    const markReady = () => {
      if (!cancelled) setFontReady(true)
    }

    if (typeof document === 'undefined' || !('fonts' in document)) {
      markReady()
      return
    }

    const fonts = document.fonts
    const moulpali = '400 1em "Moulpali"'

    if (fonts.check(moulpali)) {
      markReady()
      return
    }

    Promise.race([
      fonts.load(moulpali).then(() => fonts.ready),
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, 1200)
      }),
    ])
      .then(markReady)
      .catch(markReady)

    return () => {
      cancelled = true
    }
  }, [])

  const canShow = reduceMotion || fontReady
  const entranceDone = reduceMotion || hasEntered
  const shouldFloat = fontReady && entranceDone && !reduceMotion

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : { opacity: 0, scale: 0.94, y: 18, rotate: -1 }
      }
      animate={
        canShow
          ? { opacity: 1, scale: 1, y: 0, rotate: -1 }
          : { opacity: 0, scale: 0.94, y: 18, rotate: -1 }
      }
      transition={{
        type: 'spring',
        stiffness: 165,
        damping: 21,
        mass: 0.9,
        delay: reduceMotion ? 0 : 0.12,
      }}
      onAnimationComplete={() => {
        if (canShow) setHasEntered(true)
      }}
      className="relative w-full max-w-[720px] -rotate-1"
    >
      {/* Multi-ring scribbled nameplate */}
      <svg
        viewBox="0 0 800 420"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M24 206 C22 104 184 18 398 16 C616 16 780 106 778 210 C776 320 612 404 396 402 C182 404 26 318 24 206 Z"
            fill="none"
            stroke="#2A1D1A"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M60 330 C-4 260 -6 140 90 70 C190 -6 420 -14 600 22 C730 50 818 130 800 230 C786 320 690 396 540 420 C420 438 250 430 150 390 C110 372 80 352 66 322"
            stroke="#3E93A5"
            strokeWidth="3.5"
            opacity="0.85"
            vectorEffect="non-scaling-stroke"
            transform="rotate(-3 400 210)"
          />
          <path
            d="M30 150 C70 40 250 4 420 6 C600 8 770 70 784 200 C796 320 640 410 420 410 C230 410 40 340 22 212 C18 190 24 168 44 140 C56 124 74 112 96 104"
            stroke="#D9457F"
            strokeWidth="3"
            opacity="0.85"
            vectorEffect="non-scaling-stroke"
            transform="rotate(2.5 400 210)"
          />
          <path
            d="M70 320 C10 230 30 110 150 50 C270 -5 520 -8 640 50 C740 100 790 220 720 320 C650 410 480 432 330 424 C200 418 90 380 52 300 C40 270 52 250 80 236"
            stroke="#2A1D1A"
            strokeWidth="2"
            opacity="0.75"
            vectorEffect="non-scaling-stroke"
            transform="rotate(-1 400 210)"
          />
          <path
            d="M44 250 C20 150 120 44 300 24 C480 4 700 30 760 150 C810 250 700 380 520 404 C340 426 120 380 62 280"
            stroke="#2A1D1A"
            strokeWidth="1.6"
            opacity="0.55"
            vectorEffect="non-scaling-stroke"
            transform="rotate(3.5 400 210)"
          />
          <path
            d="M70 210 C70 120 220 56 400 54 C580 56 732 124 730 210 C728 300 580 366 400 364 C220 366 72 300 70 210 C70 196 80 186 96 180"
            stroke="#2A1D1A"
            strokeWidth="1.5"
            opacity="0.45"
            vectorEffect="non-scaling-stroke"
            transform="rotate(4 400 210)"
          />
          <path
            d="M96 220 C90 130 240 76 404 72 C566 70 706 130 708 214 C710 292 566 350 400 350 C246 350 100 296 94 226"
            stroke="#D9457F"
            strokeWidth="1.6"
            opacity="0.55"
            strokeDasharray="3 7"
            vectorEffect="non-scaling-stroke"
            transform="rotate(-5 400 210)"
          />
          <path
            d="M120 62 C170 36 240 22 300 18"
            stroke="#3E93A5"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M690 362 C640 388 580 398 520 402"
            stroke="#3E93A5"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M740 120 C762 150 770 180 768 208"
            stroke="#D9457F"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>

      {/* Main Khmer typography — entrance and float are separated to avoid transform conflicts */}
      <div className="relative -rotate-3 px-6 py-8 sm:px-14 sm:py-12 md:px-20 md:pb-11 md:pt-[60px]">
        <motion.div
          aria-hidden="true"
          animate={
            shouldFloat
              ? {
                  y: [0, -5, 0, 5, 0],
                  x: [0, 1.5, 0, -1.5, 0],
                }
              : { x: 0, y: 0 }
          }
          transition={
            shouldFloat
              ? {
                  duration: FLOAT_DURATION,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  times: [0, 0.25, 0.5, 0.75, 1],
                }
              : { duration: 0 }
          }
        >
          <h1
            id="hero-name"
            lang="km"
            className="font-khmer-display m-0 text-center text-[clamp(46px,13.5vw,128px)] font-normal leading-[1.75] text-[#CB3A74]"
          >
            ធិបតី
          </h1>
        </motion.div>
      </div>

      {/* 1. Curved arrow, top-right of center */}
      <FloatingMark
        className="-top-10 left-[calc(50%_+_36px)] sm:-top-12 sm:left-[calc(50%_+_70px)]"
        animate={{
          y: [0, -7, 3, 0],
          x: [0, 5, -3, 0],
          rotate: [0, 3, -2, 0],
        }}
        transition={{ duration: 6.3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          width="64"
          height="46"
          viewBox="0 0 64 46"
          className="scale-90 sm:scale-100"
        >
          <path
            d="M4 6 C28 -2 54 10 50 32"
            fill="none"
            stroke="#2A1D1A"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M40 26 L50 38 L58 24"
            fill="none"
            stroke="#2A1D1A"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </FloatingMark>

      {/* 2. Small flower, top-right corner */}
      <FloatingMark
        className="-top-7 right-1 sm:-top-[30px] sm:right-[14px]"
        initialRotate={14}
        animate={{
          y: [0, -8, 4, 0],
          x: [0, -5, 4, 0],
          rotate: [14, 21, 8, 14],
        }}
        transition={{
          duration: 7.3,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.4,
        }}
      >
        <BrandFlower size={46} className="scale-90 sm:scale-100" />
      </FloatingMark>

      {/* 3. Pink 4-point sparkle, mid-left */}
      <FloatingMark
        className="left-[-10px] top-6 sm:left-[-28px] sm:top-[34px] md:left-[-46px]"
        animate={{
          y: [0, -9, 3, 0],
          x: [0, 4, -4, 0],
          rotate: [0, 9, -6, 0],
        }}
        transition={{
          duration: 5.3,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.8,
        }}
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          className="scale-90 sm:scale-100"
        >
          <path
            d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z"
            fill="#D9457F"
            stroke="#2A1D1A"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </FloatingMark>

      {/* 4. Teal 4-point sparkle, bottom-right */}
      <FloatingMark
        className="bottom-1 right-[-6px] sm:bottom-[10px] sm:right-[-28px] md:right-[-46px]"
        animate={{
          y: [0, 7, -5, 0],
          x: [0, -5, 3, 0],
          rotate: [0, -10, 7, 0],
        }}
        transition={{
          duration: 4.9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.1,
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          className="scale-90 sm:scale-100"
        >
          <path
            d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z"
            fill="#3E93A5"
            stroke="#2A1D1A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </FloatingMark>

      {/* 5. Trio of colored dots, bottom-left */}
      <FloatingMark
        className="-bottom-5 left-8 sm:left-[76px]"
        animate={{
          y: [0, 6, -4, 0],
          x: [0, 6, -3, 0],
        }}
        transition={{
          duration: 6.7,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.2,
        }}
      >
        <svg width="56" height="20" viewBox="0 0 56 20">
          <circle cx="8" cy="10" r="5" fill="#2A1D1A" />
          <circle cx="27" cy="8" r="3.5" fill="#D9457F" />
          <circle
            cx="44"
            cy="11"
            r="4"
            fill="#3E93A5"
            stroke="#2A1D1A"
            strokeWidth="1.5"
          />
        </svg>
      </FloatingMark>

      {/* 6. Squiggly wave line, bottom-right */}
      <FloatingMark
        className="-bottom-7 right-14 sm:-bottom-[26px] sm:right-[150px]"
        animate={{
          y: [0, -6, 5, 0],
          x: [0, -7, 4, 0],
          rotate: [0, -2.5, 2, 0],
        }}
        transition={{
          duration: 7.8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.6,
        }}
      >
        <svg
          width="84"
          height="20"
          viewBox="0 0 84 20"
          className="scale-90 sm:scale-100"
        >
          <path
            d="M2 10 C12 -2 20 20 30 10 S48 -2 58 10 S74 20 82 10"
            fill="none"
            stroke="#2A1D1A"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </FloatingMark>

      {/* 7. Six-point asterisk, lower-left */}
      <FloatingMark
        className="bottom-16 left-[-6px] sm:bottom-[96px] sm:left-[-24px] md:left-[-34px]"
        animate={{
          y: [0, -6, 4, 0],
          x: [0, -4, 5, 0],
          rotate: [0, 14, -10, 0],
        }}
        transition={{
          duration: 7.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className="scale-90 sm:scale-100"
        >
          <g stroke="#2A1D1A" strokeWidth="3" strokeLinecap="round">
            <path d="M12 2 L12 22" />
            <path d="M3 7 L21 17" />
            <path d="M21 7 L3 17" />
          </g>
        </svg>
      </FloatingMark>

      {/* 8. Pink ring circle, top-left */}
      <FloatingMark
        className="-top-5 left-10 sm:-top-[18px] sm:left-[96px]"
        animate={{
          y: [0, 7, -5, 0],
          x: [0, 5, -4, 0],
        }}
        transition={{
          duration: 5.9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.9,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22">
          <circle
            cx="11"
            cy="11"
            r="7"
            fill="none"
            stroke="#D9457F"
            strokeWidth="3"
          />
        </svg>
      </FloatingMark>
    </motion.div>
  )
}
