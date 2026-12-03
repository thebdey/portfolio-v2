import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { BrandFlower } from './BrandFlower'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
  returnFocusRef?: RefObject<HTMLElement | null>
}

const STRIPE_STYLE = {
  background:
    'repeating-linear-gradient(135deg,#D9457F 0px,#D9457F 14px,#F2E5C6 14px,#F2E5C6 28px,#3E93A5 28px,#3E93A5 42px,#F2E5C6 42px,#F2E5C6 56px)',
}

const CHIP_COLORS = {
  pink: { background: '#D9457F', color: '#F2E5C6' },
  teal: { background: '#3E93A5', color: '#F2E5C6' },
  cream: { background: '#F2E5C6', color: '#2A1D1A' },
} as const

interface SkillGroup {
  title: string
  color: keyof typeof CHIP_COLORS
  skills: string[]
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'languages',
    color: 'pink',
    skills: ['C++', 'Python', 'JavaScript', 'Java', 'SQL'],
  },
  {
    title: 'web and frameworks',
    color: 'teal',
    skills: ['HTML', 'CSS', 'React', 'Laravel', 'FastAPI'],
  },
  {
    title: 'databases',
    color: 'teal',
    skills: ['MySQL', 'PostgreSQL'],
  },
  {
    title: 'also',
    color: 'cream',
    skills: ['Linux (Fedora)'],
  },
]

const SOFT_SKILLS = [
  'Teamwork and collaboration',
  'Willingness to learn',
  'Problem-solving',
  'Communication',
  'Time management',
]

interface ResumeProject {
  title: string
  tag: string
  subtitle: string
  bullets: string[]
}

const RESUME_PROJECTS: ResumeProject[] = [
  {
    title: 'ReanEy – Major Advisor',
    tag: 'Team',
    subtitle: 'Idea, UI, and data · Team of three · 2026',
    bullets: [
      'I came up with the project idea to help Cambodian students choose a university major.',
      'I designed the UI and collected the data the recommendations use.',
      'I worked on the ML recommendations with the backend teammate.',
      'I built the first prototype with React, FastAPI, PostgreSQL, and Gemini AI.',
    ],
  },
  {
    title: 'MOSVY Report Generator',
    tag: 'Solo',
    subtitle: 'Solo project · 2026 · Still in use',
    bullets: [
      'I built a browser tool to replace Canva for event reports on slow office wifi.',
      'It has fixed photo slots, page templates, draft saving, and PDF export.',
      'I still use it at work.',
    ],
  },
]

function getFocusable(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => !el.hasAttribute('disabled') && el.tabIndex !== -1)
}

/** Handwritten section heading with the yellow highlighter swipe from the reference. */
function CvHeading({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <h3
      className={`font-hand inline-block px-1 text-[28px] font-bold leading-[1.1] ${className}`}
      style={{
        marginLeft: '-4px',
        background: 'linear-gradient(transparent 58%, #EBD42C 58%)',
      }}
    >
      {children}
    </h3>
  )
}

function Chip({
  children,
  color,
}: {
  children: React.ReactNode
  color: keyof typeof CHIP_COLORS
}) {
  return (
    <span
      className="rounded-full border-2 border-[#2A1D1A] px-[10px] py-[2px] text-[12px] font-bold leading-[1.5] shadow-[2px_2px_0_#2A1D1A]"
      style={CHIP_COLORS[color]}
    >
      {children}
    </span>
  )
}

function MailIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2A1D1A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="block flex-none"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 7 9-7" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2A1D1A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="block flex-none"
    >
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2A1D1A"
      strokeWidth="3"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  )
}

/** Resume dialog recreated from the supplied Resume modal reference. */
export function ResumeModal({ open, onClose, returnFocusRef }: ResumeModalProps) {
  const reduceMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return

    restoreFocusRef.current =
      returnFocusRef?.current ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null)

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
  }, [onClose, open, returnFocusRef])

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => closeRef.current?.focus(), 0)
    return () => window.clearTimeout(timer)
  }, [open])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[300] flex items-center justify-center"
          initial={{ backgroundColor: 'rgba(42,29,26,0)' }}
          animate={{ backgroundColor: 'rgba(42,29,26,0.74)' }}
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
            aria-label="Resume"
            tabIndex={-1}
            initial={
              reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }
            }
            transition={
              reduceMotion
                ? { duration: 0.01 }
                : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
            }
            className="relative z-[2] flex h-[834px] max-h-[calc(100dvh-24px)] w-[966px] max-w-[calc(100%-24px)] flex-col overflow-hidden border-[3px] border-[#2A1D1A] bg-[#EBD42C] leading-[normal] shadow-[10px_10px_0_#2A1D1A] outline-none sm:max-h-[calc(100dvh-48px)] sm:max-w-[calc(100%-48px)]"
          >
            <div className="flex flex-none items-center justify-between gap-3 border-b-[3px] border-[#2A1D1A] bg-[#F2E5C6] px-3.5 py-2.5 sm:gap-4 sm:px-[18px] sm:py-3">
              <div className="flex items-center gap-[10px]">
                <BrandFlower size={28} />
                <span className="font-hand text-[26px] font-bold leading-none sm:text-[30px]">
                  resume
                </span>
                <span className="hidden text-[12px] font-medium opacity-70 sm:inline">
                  scroll to read
                </span>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3">
                <a
                  href="/resume.pdf"
                  download="Phal Chhoeunthebdey - Backend Developer.pdf"
                  aria-label="Download PDF"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[6px] border-2 border-[#2A1D1A] bg-[#2A1D1A] px-3.5 py-2 text-[14px] font-bold text-[#F2E5C6] no-underline shadow-[4px_4px_0_#D9457F] sm:px-4 sm:py-[10px]"
                >
                  <DownloadIcon />
                  <span className="hidden min-[420px]:inline">Download PDF</span>
                </a>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="flex h-11 w-11 items-center justify-center rounded-[6px] border-2 border-[#2A1D1A] bg-[#F2E5C6] p-0 shadow-[3px_3px_0_#2A1D1A]"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            <div
              className="cv-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain"
              style={{
                backgroundColor: '#EBD42C',
                backgroundImage:
                  'radial-gradient(rgba(42,29,26,0.10) 0.9px, transparent 1.1px)',
                backgroundSize: '7px 7px',
              }}
            >
              <div className="relative mx-auto my-11 mb-14 w-[866px] max-w-[calc(100%-32px)] border-[3px] border-[#2A1D1A] bg-[#F2E5C6] shadow-[8px_8px_0_#2A1D1A] max-sm:my-6 max-sm:mb-8">
                <div aria-hidden="true" className="h-[14px]" style={STRIPE_STYLE} />

                <div className="relative px-6 pt-[34px] min-[900px]:px-12">
                  <h2 className="m-0 font-hand text-[clamp(34px,7vw,54px)] font-bold leading-none">
                    Phal Chhoeunthebdey
                  </h2>
                  <div className="mt-[10px] text-[12px] font-bold uppercase tracking-[0.22em]">
                    Backend developer
                  </div>

                  <div className="mt-4 flex max-w-[560px] flex-wrap gap-x-[22px] gap-y-2">
                    <span className="flex min-w-0 items-center gap-[7px] break-all text-[13.5px] font-medium sm:break-normal sm:whitespace-nowrap">
                      <MailIcon />
                      thebdeyr@gmail.com
                    </span>
                    <span className="flex min-w-0 items-center gap-[7px] text-[13.5px] font-medium sm:whitespace-nowrap">
                      <PinIcon />
                      Areyksat, Lvea Em, Kandal
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="relative mx-auto mt-6 mb-2 w-[132px] min-[900px]:absolute min-[900px]:right-[46px] min-[900px]:top-[-18px] min-[900px]:m-0 min-[900px]:w-[150px]"
                  >
                    <div className="absolute left-1/2 top-[-12px] z-[2] -ml-[38px] h-6 w-[76px] bg-[#D9457F] opacity-[0.92]" />
                    <div className="border-2 border-[#2A1D1A] bg-[#F2E5C6] p-[9px] pb-[22px] shadow-[5px_5px_0_#2A1D1A]">
                      <div className="aspect-[4/6] w-full overflow-hidden border-2 border-[#2A1D1A]">
                        <img
                          src="/assets/profile/resume.webp"
                          alt="Phal Chhoeunthebdey"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-y-8 px-6 pb-10 pt-[42px] min-[900px]:grid-cols-[250px_minmax(0,1fr)] min-[900px]:gap-x-10 min-[900px]:gap-y-0 min-[900px]:px-12">
                  <div className="min-w-0">
                    <CvHeading className="mb-[10px]">education</CvHeading>
                    <div className="text-[15px] font-bold leading-[1.3]">
                      Bachelor&apos;s Degree in Software Engineering
                    </div>
                    <div className="mt-[2px] text-[13px]">
                      BELTEI International University
                    </div>
                    <div className="mt-[3px] text-[11px] font-bold tracking-[0.12em] text-[#B02B65]">
                      2023 – 2027 · EXPECTED
                    </div>

                    <div className="mt-[14px] text-[15px] font-bold leading-[1.3]">
                      High School Diploma
                    </div>
                    <div className="mt-[2px] text-[13px]">
                      Chea Sim Beoung Keng Kang High School
                    </div>
                    <div className="mt-[3px] text-[11px] font-bold tracking-[0.12em] text-[#B02B65]">
                      2017 – 2023
                    </div>

                    <CvHeading className="mb-[10px] mt-[30px]">skills</CvHeading>
                    {SKILL_GROUPS.map((group) => (
                      <div key={group.title}>
                        <div className="font-hand mb-[5px] mt-[10px] text-[21px] font-bold leading-none text-[#B02B65]">
                          {group.title}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {group.skills.map((skill) => (
                            <Chip key={skill} color={group.color}>
                              {skill}
                            </Chip>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="mt-2 text-[12px] leading-[1.5] opacity-80">
                      Linux: basic command line and system troubleshooting.
                    </div>

                    <CvHeading className="mb-[8px] mt-[26px]">
                      soft skills
                    </CvHeading>
                    <div className="text-[13.5px] font-medium leading-[1.7]">
                      {SOFT_SKILLS.map((skill, index) => (
                        <span key={skill}>
                          {skill}
                          {index < SOFT_SKILLS.length - 1 && <br />}
                        </span>
                      ))}
                    </div>

                    <CvHeading className="mb-[8px] mt-[26px]">
                      languages
                    </CvHeading>
                    <div className="flex justify-between border-b-[1.5px] border-dashed border-[rgba(42,29,26,0.45)] px-0 py-1 text-[13.5px] font-medium">
                      <span>Khmer</span>
                      <b>Native</b>
                    </div>
                    <div className="flex justify-between px-0 py-1 text-[13.5px] font-medium">
                      <span>English</span>
                      <b>Intermediate</b>
                    </div>
                  </div>

                  <div className="relative min-w-0 border-t-2 border-dashed border-[rgba(42,29,26,0.5)] pt-8 min-[900px]:border-l-2 min-[900px]:border-t-0 min-[900px]:pl-9 min-[900px]:pt-0">
                    <CvHeading className="mb-[10px]">career summary</CvHeading>
                    <p className="m-0 text-[14px] font-medium leading-[1.7]">
                      I&apos;m a software engineering student at BELTEI, finishing in
                      early 2027. I spend most of my time on backend work: data,
                      rules, APIs, and the parts that make everything else run. Right
                      now I work at MOSVY in the media department, taking photos and
                      handling basic IT. I built a report tool there that&apos;s still
                      in use.
                    </p>

                    <CvHeading className="mb-[10px] mt-[30px]">
                      work experience
                    </CvHeading>
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <div className="text-[17px] font-bold leading-[1.25]">
                          Photographer &amp; IT Support Assistant
                        </div>
                        <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.14em] text-[#B02B65]">
                          Jul 2025 – present
                        </span>
                      </div>
                      <div className="mt-[2px] text-[13px] font-medium opacity-80">
                        Ministry of Social Affairs, Veterans and Youth Rehabilitation
                      </div>
                      <ul className="mb-0 mt-2 list-disc pl-[18px] text-[13.5px] font-medium leading-[1.55]">
                        <li className="mb-[3px]">
                          I capture photographs during official events, meetings,
                          ceremonies, and ministry activities.
                        </li>
                        <li className="mb-[3px]">
                          I provide basic IT support and help staff solve minor
                          technical problems.
                        </li>
                      </ul>
                    </div>

                    <CvHeading className="mb-[10px] mt-[30px]">projects</CvHeading>
                    {RESUME_PROJECTS.map((project, index) => (
                      <div
                        key={project.title}
                        className={index === 0 ? '' : 'mt-[22px]'}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <div className="text-[17px] font-bold leading-[1.25]">
                            {project.title}
                          </div>
                          <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.14em] text-[#B02B65]">
                            {project.tag}
                          </span>
                        </div>
                        <div className="mt-[2px] text-[13px] font-medium opacity-80">
                          {project.subtitle}
                        </div>
                        <ul className="mb-0 mt-2 list-disc pl-[18px] text-[13.5px] font-medium leading-[1.55]">
                          {project.bullets.map((bullet) => (
                            <li key={bullet} className="mb-[3px]">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div aria-hidden="true" className="h-[14px]" style={STRIPE_STYLE} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
