import { motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type UIEvent as ReactUIEvent,
} from 'react'
import { photos, type PhotoItem } from '../../data/about'
import { SectionHeading } from './SectionHeading'
import { riseIn, type ReduceMotion } from './motion'

const FRAME_WIDTH = 320
const SPEED = 50 // px per second
const TWEEN_DURATION = 420

const HATCHES = [
  'repeating-linear-gradient(45deg, #3E93A5 0px, #3E93A5 10px, #5BA9B8 10px, #5BA9B8 20px)',
  'repeating-linear-gradient(45deg, #D9457F 0px, #D9457F 10px, #E2629A 10px, #E2629A 20px)',
  'repeating-linear-gradient(45deg, #D4A91E 0px, #D4A91E 10px, #E0BA3A 10px, #E0BA3A 20px)',
]

function Sprockets() {
  return (
    <div
      aria-hidden="true"
      className="my-2 h-[10px]"
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, #F2E5C6 0, #F2E5C6 10px, transparent 10px, transparent 20px)',
      }}
    />
  )
}

function Frame({
  photo,
  index,
  clone = false,
}: {
  photo: PhotoItem
  index: number
  clone?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const hatch = HATCHES[index % HATCHES.length]
  const number = String((index % photos.length) + 1).padStart(2, '0')
  const showImage = Boolean(photo.src) && !failed

  return (
    <figure
      data-photo-frame
      aria-hidden={clone || undefined}
      inert={clone || undefined}
      className="box-border w-[320px] shrink-0 snap-start px-[10px]"
    >
      <Sprockets />
      <div
        className="relative h-[210px] overflow-hidden rounded-[4px]"
        style={{ backgroundImage: hatch }}
      >
        {showImage ? (
          <img
            src={photo.src}
            alt={photo.alt}
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div role="img" aria-label={photo.alt} className="absolute inset-0" />
        )}
        <span className="absolute left-3 top-[10px] text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2E5C6]">
          Photo {number}
        </span>
        <figcaption
          className="font-hand absolute inset-x-0 bottom-0 px-[14px] pb-[11px] pt-[34px] text-[24px] font-medium leading-[1.1] text-[#F2E5C6]"
          style={{ backgroundImage: 'linear-gradient(transparent, rgba(30,21,18,0.88))' }}
        >
          {photo.caption}
        </figcaption>
      </div>
      <Sprockets />
    </figure>
  )
}

/** Seamless film-strip carousel with drag, keyboard, and reduced-motion modes. */
export function BehindTheCamera() {
  const reduceMotion = useReducedMotion()
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const offsetRef = useRef(0)
  const tweenRef = useRef<{
    from: number
    to: number
    start: number
  } | null>(null)
  const pausedRef = useRef({ hover: false, focus: false, drag: false })
  const visibleRef = useRef(true)
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startOffset: number
    startScroll: number
  } | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [announcement, setAnnouncement] = useState('')
  const loop = [...photos, ...photos]
  const singleWidth = photos.length * FRAME_WIDTH

  const indexForOffset = useCallback((offset: number) => {
    const viewport = viewportRef.current
    const center = offset + (viewport?.clientWidth ?? 0) / 2
    return Math.floor(center / FRAME_WIDTH) % photos.length
  }, [])

  const announceStep = useCallback(
    (offset: number) => {
      const index = indexForOffset(offset)
      setAnnouncement(`Photo ${index + 1} of ${photos.length}`)
    },
    [indexForOffset],
  )

  const syncCounter = useCallback(
    (offset: number) => {
      const index = indexForOffset(offset)
      setActiveIndex((previous) => (previous === index ? previous : index))
    },
    [indexForOffset],
  )

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport || reduceMotion || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting
      },
      { rootMargin: '120px' },
    )
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [reduceMotion])

  useEffect(() => {
    if (reduceMotion) return
    let frame = 0
    let last = performance.now()

    const tick = (now: number) => {
      const delta = Math.min(now - last, 64) / 1000
      last = now
      const tween = tweenRef.current

      if (tween) {
        const progress = Math.min(1, (now - tween.start) / TWEEN_DURATION)
        const eased = 1 - Math.pow(1 - progress, 3)
        offsetRef.current = tween.from + (tween.to - tween.from) * eased
        if (progress >= 1) tweenRef.current = null
      } else {
        const paused =
          !visibleRef.current ||
          pausedRef.current.hover ||
          pausedRef.current.focus ||
          pausedRef.current.drag
        if (!paused) offsetRef.current += SPEED * delta
      }

      const normalized =
        ((offsetRef.current % singleWidth) + singleWidth) % singleWidth
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-normalized}px, 0, 0)`
      }
      syncCounter(normalized)
      frame = window.requestAnimationFrame(tick)
    }

    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [reduceMotion, singleWidth, syncCounter])

  const step = useCallback(
    (direction: number) => {
      if (reduceMotion) {
        const viewport = viewportRef.current
        if (!viewport) return
        const next =
          (((viewport.scrollLeft + direction * FRAME_WIDTH) % singleWidth) +
            singleWidth) %
          singleWidth
        viewport.scrollLeft = next
        syncCounter(next)
        announceStep(next)
        return
      }

      tweenRef.current = null
      const from = offsetRef.current
      const to = from + direction * FRAME_WIDTH
      tweenRef.current = {
        from,
        to,
        start: performance.now(),
      }
      announceStep(((to % singleWidth) + singleWidth) % singleWidth)
    },
    [announceStep, reduceMotion, singleWidth, syncCounter],
  )

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    const viewport = viewportRef.current
    if (!viewport) return
    tweenRef.current = null
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetRef.current,
      startScroll: viewport.scrollLeft,
    }
    pausedRef.current.drag = true
    try {
      viewport.setPointerCapture(event.pointerId)
    } catch {
      // Synthetic pointers may refuse capture; the drag still tracks movement.
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const delta = event.clientX - drag.startX
    const viewport = viewportRef.current
    if (reduceMotion && viewport) {
      viewport.scrollLeft = drag.startScroll - delta
      syncCounter(viewport.scrollLeft)
    } else {
      offsetRef.current = drag.startOffset - delta
    }
  }

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    dragRef.current = null
    pausedRef.current.drag = false
    const viewport = viewportRef.current
    const offset =
      reduceMotion && viewport ? viewport.scrollLeft : offsetRef.current
    announceStep(((offset % singleWidth) + singleWidth) % singleWidth)
    if (viewport?.hasPointerCapture(event.pointerId)) {
      try {
        viewport.releasePointerCapture(event.pointerId)
      } catch {
        // Capture may already have been released by the browser.
      }
    }
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      step(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      step(1)
    }
  }

  const handleScroll = (event: ReactUIEvent<HTMLDivElement>) => {
    if (!reduceMotion) return
    syncCounter(event.currentTarget.scrollLeft)
  }

  const counter = `${String(activeIndex + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`

  return (
    <section
      id="photos"
      data-nav-anchor
      aria-labelledby="about-photos-heading"
      className="relative z-10 px-5 pb-20 pt-24 sm:px-10 sm:pb-[140px] sm:pt-44 xl:pr-24"
    >
      <div className="mx-auto w-full max-w-[1100px]">
        <SectionHeading
          id="about-photos-heading"
          title="behind the camera"
          rotate={1.4}
          underline="dashes"
          subtitle="Photography is my main job at the ministry. These are a few frames I'm happy with."
          subtitleSize={28}
          reduceMotion={reduceMotion}
        />

        <motion.div
          {...riseIn(reduceMotion as ReduceMotion, 0.1, 20, 0.2)}
          className="mt-[46px]"
          onFocus={() => {
            pausedRef.current.focus = true
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              pausedRef.current.focus = false
            }
          }}
        >
          <div
            ref={viewportRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Photography carousel. Use the arrow keys to change frames."
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => {
              pausedRef.current.hover = true
            }}
            onMouseLeave={() => {
              pausedRef.current.hover = false
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onScroll={handleScroll}
            className="focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#1F5F6B]"
            style={{
              overflowX: reduceMotion ? 'auto' : 'hidden',
              scrollSnapType: reduceMotion ? 'x mandatory' : 'none',
              touchAction: 'pan-y',
              border: '2px solid #2A1D1A',
              background: '#1E1512',
              boxShadow: '6px 6px 0 #2A1D1A',
            }}
          >
            <div
              ref={trackRef}
              data-film-track
              className="flex w-max will-change-transform"
              style={{ transform: reduceMotion ? 'none' : undefined }}
            >
              {loop.map((photo, index) => (
                <Frame
                  key={`${photo.caption}-${index}`}
                  photo={photo}
                  index={index}
                  clone={index >= photos.length}
                />
              ))}
            </div>
          </div>

          <div className="mt-[26px] flex items-center justify-center gap-5">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => step(-1)}
              className="flex h-[46px] w-[46px] items-center justify-center border-2 border-[#2A1D1A] bg-[#F2E5C6] p-0 shadow-[3px_3px_0_#2A1D1A] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <ChevronLeft size={22} strokeWidth={2.5} aria-hidden="true" />
            </button>
            <span
              data-carousel-counter
              className="font-hand min-w-[90px] text-center text-[28px] font-bold"
            >
              {counter}
            </span>
            <span className="sr-only" aria-live="polite">
              {announcement}
            </span>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => step(1)}
              className="flex h-[46px] w-[46px] items-center justify-center border-2 border-[#2A1D1A] bg-[#F2E5C6] p-0 shadow-[3px_3px_0_#2A1D1A] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <ChevronRight size={22} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
