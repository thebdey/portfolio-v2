import { motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { allProjects } from '../data/projects'

export interface SectionDef {
  id: string
  label: string
  /** Scroll to the absolute page top instead of centering this section. */
  scrollToTop?: boolean
}

const HOME_SECTIONS: SectionDef[] = [
  { id: 'hero', label: 'Introduction', scrollToTop: true },
  { id: 'about-preview', label: 'About' },
  { id: 'featured-projects', label: 'Featured Projects' },
  { id: 'contact', label: 'Get in Touch' },
]

const PROJECT_SECTIONS: SectionDef[] = allProjects.map((p) => ({
  id: p.id,
  label: p.title,
}))

const ABOUT_SECTIONS: SectionDef[] = [
  { id: 'intro', label: 'Intro', scrollToTop: true },
  { id: 'how', label: 'How I work' },
  { id: 'path', label: 'Path' },
  { id: 'stack', label: 'Stack' },
  { id: 'photos', label: 'Photos' },
]

const PAGE_SECTIONS: Record<string, SectionDef[]> = {
  '/': HOME_SECTIONS,
  '/about': ABOUT_SECTIONS,
  '/projects': PROJECT_SECTIONS,
}

const HEADER_OFFSET = 88
const SCROLL_SETTLE_PX = 2
const SCROLL_MAX_WAIT_MS = 1400

function getSections(pathname: string): SectionDef[] {
  return PAGE_SECTIONS[pathname] ?? []
}

function getActivationLine() {
  // Consistent reference below sticky header; low enough to work with centered sections.
  return Math.max(HEADER_OFFSET + 40, Math.round(window.innerHeight * 0.34))
}
const TOP_SCROLL_THRESHOLD = 5

function getScrollTarget(el: HTMLElement) {
  // Prefer visible content anchor to avoid centering large top padding.
/**
 * ProjectModal locks the page with `position: fixed; top: -scrollY`, which
 * resets window.scrollY to 0 without visually moving any section. Detect that
 * state so active-section math can rely on stable bounding rects instead.
 */
function isPageScrollLocked() {
  if (typeof document === 'undefined') return false
  const { body } = document
  return body.style.position === 'fixed' || body.style.overflow === 'hidden'
}

  const anchor =
    el.querySelector<HTMLElement>('[data-nav-anchor]') ??
    (el.firstElementChild instanceof HTMLElement ? el.firstElementChild : null)
  return anchor ?? el
}

function getActiveSectionId(sections: SectionDef[]) {
  if (!sections.length) return ''
  const scrollLocked = isPageScrollLocked()
  // At the absolute top, always anchor on the first section. This also covers
  // initial paint, scroll restoration, and scrolling back up to the top.
  // Skip while a modal locks scrolling: its position:fixed lock drops scrollY
  // to 0 even though the underlying page has not moved.
  if (!scrollLocked && window.scrollY <= TOP_SCROLL_THRESHOLD) {
    return sections[0].id
  }

  const activationLine = getActivationLine()
  let current = sections[0].id

  for (const section of sections) {
    const el = document.getElementById(section.id)
    if (!el) continue
    const top = el.getBoundingClientRect().top
    if (top - activationLine <= 0) current = section.id
  }

  const atBottom =
    window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 24
  if (atBottom) current = sections[sections.length - 1].id
  return current
}

    // While locked, body is fixed at -scrollY, so viewport-relative section
    // tops remain identical to the pre-modal page and stay authoritative.
/** Fixed right-side per-page editorial section progress navigation. */
export function VerticalSectionNav() {
  const { pathname } = useLocation()
  const sections = getSections(pathname)
  if (!sections.length) return null
    !scrollLocked &&
  return <VerticalSectionNavInner key={pathname} sections={sections} />
}

function VerticalSectionNavInner({ sections }: { sections: SectionDef[] }) {
  const reduceMotion = useReducedMotion()
  const [activeId, setActiveId] = useState<string>(sections[0].id)
  const [indicatorY, setIndicatorY] = useState(0)
  const [hiddenByFooter, setHiddenByFooter] = useState(false)
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const trackRef = useRef<HTMLDivElement | null>(null)
  const navRef = useRef<HTMLElement | null>(null)
  const activeIdRef = useRef(activeId)
  const programmaticRef = useRef<{
    targetY: number
    id: string
    cleanup: () => void
  } | null>(null)

  useEffect(() => {
    activeIdRef.current = activeId
  }, [activeId])

  const updateIndicator = useCallback((id: string) => {
    const item = itemRefs.current[id]
    const track = trackRef.current
    if (!item || !track) return
    const trackRect = track.getBoundingClientRect()
    const itemRect = item.getBoundingClientRect()
    setIndicatorY(itemRect.top - trackRect.top + itemRect.height / 2)
  }, [])

  useLayoutEffect(() => {
    updateIndicator(activeId)
  }, [activeId, updateIndicator])

  // Recalculate indicator on resize, font load, and label/layout changes.
  useEffect(() => {
    const handleLayout = () => updateIndicator(activeIdRef.current)
    window.addEventListener('resize', handleLayout)

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(handleLayout)
        : null
    if (ro && trackRef.current) ro.observe(trackRef.current)
    for (const section of sections) {
      const item = itemRefs.current[section.id]
      if (ro && item) ro.observe(item)
    }

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    fonts?.ready?.then(handleLayout).catch(() => {})

    return () => {
      window.removeEventListener('resize', handleLayout)
      ro?.disconnect()
    }
  }, [sections, updateIndicator])

  const syncActiveFromPosition = useCallback(() => {
    const current = getActiveSectionId(sections)
    if (current) setActiveId((prev) => (prev === current ? prev : current))
  }, [sections])


  // Deterministic active section based on actual section positions.
  useEffect(() => {
    if (!sections.length) return

    let raf = 0
    const onScrollOrResize = () => {
      window.cancelAnimationFrame(raf)
      raf = window.requestAnimationFrame(() => {
        if (programmaticRef.current) return
        syncActiveFromPosition()
      })
    }

    onScrollOrResize()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [sections, syncActiveFromPosition])

  // Hide only when nav would actually overlap footer content.
  useEffect(() => {
    const checkFooter = () => {
      const footer = document.getElementById('contact')
      const nav = navRef.current
      if (!footer || !nav) {
        setHiddenByFooter(false)
        return
      }
      const footerRect = footer.getBoundingClientRect()
      const navRect = nav.getBoundingClientRect()
      const overlaps =
        footerRect.top < window.innerHeight &&
        navRect.bottom > footerRect.top + 20 &&
        navRect.top < footerRect.bottom
      setHiddenByFooter(overlaps)
    }
    let raf = 0
    const onScrollOrResize = () => {
      window.cancelAnimationFrame(raf)
      raf = window.requestAnimationFrame(checkFooter)
    }

    checkFooter()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    // Re-sync after bfcache restores or the browser reapplies a saved scroll position.
    window.addEventListener('pageshow', onScrollOrResize)
    window.addEventListener('resize', onScrollOrResize)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('pageshow', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [sections])

  useEffect(() => {
    return () => {
      programmaticRef.current?.cleanup()
      programmaticRef.current = null
    }
  }, [])

  const handleClick = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return

    setActiveId(id)

    // Cancel any in-flight programmatic scroll sync.
    programmaticRef.current?.cleanup()
    programmaticRef.current = null

    const prefersReduced =
      reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const viewportH = window.innerHeight
    const target = getScrollTarget(el)
    const rect = target.getBoundingClientRect()
    const elTop = rect.top + window.scrollY
    const elHeight = rect.height
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - viewportH,
    )
    const viewportMid = viewportH / 2
    const availableH = viewportH - HEADER_OFFSET - 24
    const minTop = elTop - HEADER_OFFSET - 24

    let top: number
    if (section?.scrollToTop) {
      // Introduction is the page start: go to the absolute top, not its center.
      top = 0
    } else if (elHeight >= availableH) {
      // Tall sections: keep starting content visible below sticky header.
      top = minTop
    } else {
      // Center target's visual center at viewport midpoint (50vh).
      top = elTop + elHeight / 2 - viewportMid
      // Only guard against sticky-header overlap; do not add arbitrary offset.
      top = Math.max(top, minTop)
    }
    top = Math.min(maxScroll, Math.max(0, top))

    window.scrollTo({
      top,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })

    if (prefersReduced) {
      window.requestAnimationFrame(syncActiveFromPosition)
      return
    }

    // Wait for actual scroll settle instead of fixed timeout.
    let settledFrames = 0
    let lastY = window.scrollY
    let raf = 0
    let timeout = 0
    let done = false

    const finish = () => {
      if (done) return
      done = true
      window.cancelAnimationFrame(raf)
      window.clearTimeout(timeout)
    const section = sections.find((item) => item.id === id)
      window.removeEventListener('wheel', onInterrupt)
      window.removeEventListener('touchstart', onInterrupt)
      window.removeEventListener('keydown', onInterruptKey)
      // The scrollend fast path wraps `cleanup`, so compare the operation's
      // identity instead of the cleanup reference when clearing the ref.
      const activeProgrammatic = programmaticRef.current
      if (
        activeProgrammatic &&
        activeProgrammatic.id === id &&
        activeProgrammatic.targetY === top
      ) {
        programmaticRef.current = null
      }
      syncActiveFromPosition()
    }

    const onInterrupt = () => finish()
    const onInterruptKey = (e: KeyboardEvent) => {
      const keys = [
        'ArrowUp',
        'ArrowDown',
        'PageUp',
        'PageDown',
        'Home',
        'End',
        ' ',
      ]
      if (keys.includes(e.key)) finish()
    }

    const cleanup = () => {
      if (done) return
      done = true
      window.cancelAnimationFrame(raf)
      window.clearTimeout(timeout)
      window.removeEventListener('wheel', onInterrupt)
      window.removeEventListener('touchstart', onInterrupt)
      window.removeEventListener('keydown', onInterruptKey)
    }

    const tick = () => {
      const y = window.scrollY
      const nearTarget = Math.abs(y - top) <= SCROLL_SETTLE_PX
      const stable = Math.abs(y - lastY) <= SCROLL_SETTLE_PX
      lastY = y
      settledFrames = stable || nearTarget ? settledFrames + 1 : 0
      if (settledFrames >= 6) {
        finish()
        return
      }
      raf = window.requestAnimationFrame(tick)
    }

    window.addEventListener('wheel', onInterrupt, { passive: true })
    window.addEventListener('touchstart', onInterrupt, { passive: true })
    window.addEventListener('keydown', onInterruptKey)
    timeout = window.setTimeout(finish, SCROLL_MAX_WAIT_MS)
    programmaticRef.current = { targetY: top, id, cleanup }
    // Start checking after browser has queued scroll.
    raf = window.requestAnimationFrame(tick)

    // Use scrollend when available as an additional fast path.
    if ('onscrollend' in window) {
      const onScrollEnd = () => {
        window.removeEventListener('scrollend', onScrollEnd)
        // Give layout a frame to settle, then finish.
        window.requestAnimationFrame(finish)
      }
      window.addEventListener('scrollend', onScrollEnd)
      const prevCleanup = cleanup
      programmaticRef.current.cleanup = () => {
        window.removeEventListener('scrollend', onScrollEnd)
        prevCleanup()
      }
    }
  }

  const isSingle = sections.length <= 1

  return (
    <motion.nav
      ref={navRef}
      aria-label="Page section progress"
      initial={reduceMotion ? false : { opacity: 0, x: 10 }}
      animate={{
        opacity: hiddenByFooter ? 0 : 1,
        x: hiddenByFooter ? 10 : 0,
      }}
      transition={{
        duration: reduceMotion ? 0.01 : 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:block 2xl:right-8"
      style={{ pointerEvents: hiddenByFooter ? 'none' : 'auto' }}
    >
      <div
        ref={trackRef}
        className={`relative flex h-[min(40vh,28rem)] min-h-[14rem] max-h-[calc(100vh-8rem)] flex-col items-end pr-6 py-2 ${
          isSingle ? 'justify-center' : 'justify-between'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute bottom-2 right-[9px] top-2 w-px"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(42,29,26,0.38) 0 3px, transparent 3px 8px)',
          }}
        />

        <motion.span
          aria-hidden="true"
          className="absolute right-[4px] h-[11px] w-[11px] rounded-full border-[2px] border-[#2A1D1A] bg-[#D9457F]"
          style={{ top: 0 }}
          animate={{ y: indicatorY - 5.5 }}
          transition={
            reduceMotion
              ? { duration: 0.01 }
              : { type: 'spring', stiffness: 340, damping: 32, mass: 0.65 }
          }
        />

        {sections.map((section) => {
          const active = section.id === activeId
          return (
            <button
              key={section.id}
              ref={(el) => {
                itemRefs.current[section.id] = el
              }}
              type="button"
              onClick={() => handleClick(section.id)}
              aria-current={active ? 'true' : undefined}
              aria-label={`Scroll to ${section.label}`}
              className="group relative flex min-h-[32px] max-w-[11rem] items-center justify-end pr-1 text-right transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E93A5] 2xl:max-w-[12rem]"
            >
              <span
                className={`font-hand text-[17px] leading-[1.05] [overflow-wrap:anywhere] transition-all duration-200 2xl:text-[18px] ${
                  active
                    ? 'font-bold text-[#2A1D1A]'
                    : 'font-medium text-[#2A1D1A]/45 group-hover:text-[#2A1D1A]/75'
                }`}
              >
                {section.label}
              </span>
              <span
                aria-hidden="true"
                className={`absolute -right-[15px] top-1/2 h-[5px] w-[5px] -translate-y-1/2 rounded-full border border-[#2A1D1A]/40 transition-all duration-200 ${
                  active
                    ? 'scale-0 opacity-0'
                    : 'bg-[#F2E5C6] group-hover:border-[#2A1D1A]/65'
                }`}
              />
            </button>
          )
        })}
      </div>
    </motion.nav>
  )
}
