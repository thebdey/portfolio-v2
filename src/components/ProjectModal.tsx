import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { KhmerOrnament } from './KhmerOrnament'
import { ProjectStatusTag } from './ProjectStatusTag'
import { noOrphan } from '../lib/noOrphan'
import { STRIPE_BACKGROUNDS, TAG_RADII } from '../data/patterns'
import { getFullProject, type ProjectItem } from '../data/projects'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

function getFocusable(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => !el.hasAttribute('disabled') && el.tabIndex !== -1)
}

/** Accessible project detail dialog with simple fade/scale transition. */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduceMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  const titleId = useId()

  const details = project ? getFullProject(project) : null
  const screenshots = details?.screenshots ?? []
  const stripe = details ? STRIPE_BACKGROUNDS[details.stripeTheme] : null

  useEffect(() => {
    if (!project) return
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const scrollY = window.scrollY
    const body = document.body
    const html = document.documentElement
    const scrollbarWidth = window.innerWidth - html.clientWidth
    const prev = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
      htmlScrollBehavior: html.style.scrollBehavior,
    }

    html.style.scrollBehavior = 'auto'
    body.style.overflow = 'hidden'
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return
      const dialog = dialogRef.current
      if (!dialog) return

      const focusable = getFocusable(dialog)
      if (focusable.length === 0) {
        event.preventDefault()
        dialog.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || active === dialog) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      body.style.overflow = prev.overflow
      body.style.position = prev.position
      body.style.top = prev.top
      body.style.left = prev.left
      body.style.right = prev.right
      body.style.width = prev.width
      body.style.paddingRight = prev.paddingRight

      const restore = () => window.scrollTo({ top: scrollY, left: 0, behavior: 'auto' })
      restore()
      restoreFocusRef.current?.focus({ preventScroll: true })
      requestAnimationFrame(() => {
        restore()
        requestAnimationFrame(() => {
          restore()
          html.style.scrollBehavior = prev.htmlScrollBehavior
        })
      })
    }
  }, [onClose, project])

  useEffect(() => {
    if (!project) return
    const t = window.setTimeout(() => closeRef.current?.focus(), 0)
    return () => window.clearTimeout(t)
  }, [project])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {project && details && stripe && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-end justify-center px-3 py-3 sm:items-center sm:px-6 sm:py-6"
          initial={{ backgroundColor: 'rgba(42,29,26,0)' }}
          animate={{ backgroundColor: 'rgba(42,29,26,0.45)' }}
          exit={{ backgroundColor: 'rgba(42,29,26,0)' }}
          transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={
              reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.985 }
            }
            transition={
              reduceMotion
                ? { duration: 0.01 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
            className="scrollbar-hidden relative h-[calc(100dvh-1.5rem)] w-full max-w-[880px] overflow-y-auto border-2 border-[#2A1D1A] bg-[#F2E5C6] shadow-[8px_8px_0_#2A1D1A] outline-none sm:h-[calc(100dvh-3rem)] md:h-[min(820px,calc(100dvh-3rem))] md:overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 artboard-pattern opacity-[0.04]"
            />

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center border-2 border-[#2A1D1A] bg-[#F2E5C6] text-[#2A1D1A] shadow-[3px_3px_0_#2A1D1A] transition-transform hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#2A1D1A] sm:right-4 sm:top-4"
            >
              <X size={18} strokeWidth={2.4} />
            </button>

            <div className="relative grid gap-0 md:h-full md:min-h-0 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:grid-rows-[minmax(0,1fr)]">
                <div className="border-b-2 border-[#2A1D1A] p-5 pt-16 sm:p-6 sm:pt-16 md:flex md:min-h-0 md:flex-col md:border-b-0 md:border-r-2 md:pt-6">
                  {screenshots.length ? (
                    <div
                      role="region"
                      aria-label={details.screenshotAriaLabel}
                      tabIndex={0}
                      className="scrollbar-hidden max-h-[42dvh] space-y-4 overflow-y-auto overscroll-contain pr-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1D1A] sm:max-h-[48dvh] md:max-h-none md:min-h-0 md:flex-1"
                    >
                      {screenshots.map((screenshot, index) => (
                        <figure
                          key={screenshot}
                          className="overflow-hidden border-2 border-[#2A1D1A] bg-[#F2E5C6] shadow-[3px_3px_0_#2A1D1A]"
                        >
                          <img
                            src={screenshot}
                            alt={`${details.title} screenshot ${index + 1}`}
                            loading={index === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            className="block h-auto w-full"
                          />
                          <figcaption className="border-t-2 border-[#2A1D1A] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2A1D1A]/75">
                            screenshot {String(index + 1).padStart(2, '0')} /{' '}
                            {String(screenshots.length).padStart(2, '0')}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : (
                    <div
                      role="img"
                      aria-label={details.screenshotAriaLabel}
                      className="relative flex min-h-[220px] items-center justify-center border-2 border-[#2A1D1A] text-[12px] font-bold uppercase tracking-[0.18em] sm:min-h-[280px]"
                      style={{ background: stripe.background, color: stripe.textColor }}
                    >
                      <KhmerOrnament className="absolute left-3 top-3 h-7 w-7 text-[#2A1D1A]/35" />
                      <KhmerOrnament className="absolute right-3 top-3 h-7 w-7 -scale-x-100 text-[#2A1D1A]/35" />
                      <KhmerOrnament className="absolute bottom-3 left-3 h-7 w-7 -scale-y-100 text-[#2A1D1A]/25" />
                      <KhmerOrnament className="absolute bottom-3 right-3 h-7 w-7 scale-x-[-1] scale-y-[-1] text-[#2A1D1A]/25" />
                      <span className="font-hand absolute left-3 top-3 border-2 border-[#2A1D1A] bg-[#F2E5C6] px-2.5 py-0.5 text-[22px] font-normal leading-none tracking-normal text-[#2A1D1A]">
                        {details.number}
                      </span>
                      <span className="relative z-[1]">Screenshot</span>
                    </div>
                  )}
                </div>

                <div className="scrollbar-hidden p-5 sm:p-6 md:min-h-0 md:overflow-y-auto md:p-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2A1D1A]/75">
                    Project {details.number}
                  </p>
                  <h2
                    id={titleId}
                    className="font-hand mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[clamp(32px,7vw,52px)] font-bold leading-[0.95] text-[#2A1D1A]"
                  >
                    <span>{details.title}</span>
                    <ProjectStatusTag
                      status={details.status}
                      className="relative -top-[1px] px-2.5 py-[3px] text-[11px]"
                    />
                  </h2>
                  <p className="mt-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#2A1D1A]">
                    {details.subtitle}
                  </p>

                  <p className="mt-5 text-[15px] leading-[1.6] text-[#2A1D1A]">
                    {noOrphan(details.description)}
                  </p>

                  {details.roleAndYear && (
                    <div className="mt-5 border-t-2 border-[#2A1D1A]/15 pt-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2A1D1A]/70">
                        Role / contribution
                      </p>
                      <p className="mt-1.5 text-[14px] font-medium leading-[1.5] text-[#2A1D1A]">
                        {noOrphan(details.roleAndYear)}
                      </p>
                    </div>
                  )}

                  <div className="mt-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2A1D1A]/70">
                      Technologies
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {details.tags.map((tag, index) => (
                        <span
                          key={tag}
                          className="border-[1.5px] border-[#2A1D1A] px-2.5 py-[3px] text-[12px] font-bold"
                          style={{ borderRadius: TAG_RADII[index % TAG_RADII.length] }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {details.links.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t-2 border-[#2A1D1A]/15 pt-4">
                      {details.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="txt-link inline-flex min-h-[36px] items-center text-[14px] font-bold sm:min-h-0"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
