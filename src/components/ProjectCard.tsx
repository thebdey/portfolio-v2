import { motion, useReducedMotion } from 'motion/react'
import { KhmerOrnament } from './KhmerOrnament'
import { ProjectStatusTag } from './ProjectStatusTag'
import { noOrphan } from '../lib/noOrphan'
import { STRIPE_BACKGROUNDS, TAG_RADII, TAPE_BACKGROUNDS } from '../data/patterns'
import { getFullProject, type ProjectItem } from '../data/projects'

/** Stable motion targets so re-renders (e.g. opening the modal) never replay entrances. */
const FADE_UP_HIDDEN = { opacity: 0, y: 18 }
const FADE_UP_VISIBLE = { opacity: 1, y: 0 }
const DROP_IN_HIDDEN = { opacity: 0, y: -35, scale: 1.1 }
const DROP_IN_VISIBLE = { opacity: 1, y: 0, scale: 1 }

interface ProjectCardProps {
  project: ProjectItem
  variant: 'home' | 'projects'
  onSelect?: (project: ProjectItem) => void
  restingRotateDeg?: number
  entranceDelay?: number
  /** 'mount' plays as soon as the card mounts; 'in-view' waits for viewport entry. */
  entrance?: 'mount' | 'in-view'
  /** 'drop-in' starts above and slightly larger, then settles; 'fade-up' is the subtle rise. */
  entranceEffect?: 'fade-up' | 'drop-in'
}

/** Editorial project card used on Home and Projects. */
export function ProjectCard({
  project,
  variant,
  onSelect,
  restingRotateDeg,
  entranceDelay = 0,
  entrance = 'in-view',
  entranceEffect = 'fade-up',
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion()
  const stripe = STRIPE_BACKGROUNDS[project.stripeTheme]
  const tape = TAPE_BACKGROUNDS[project.tapeColor]
  const screenshotPreview = getFullProject(project).screenshots?.[0]
  const isHome = variant === 'home'
  const TitleTag = isHome ? 'h3' : 'h2'
  const interactive = Boolean(onSelect)
  const descriptionId = `project-desc-${project.id}-${variant}`
  const restingRotate = restingRotateDeg ?? project.cardRotateDeg
  const entranceOnMount = entrance === 'mount'
  const dropIn = entranceEffect === 'drop-in'
  const entranceHidden = dropIn ? DROP_IN_HIDDEN : FADE_UP_HIDDEN
  const entranceVisible = dropIn ? DROP_IN_VISIBLE : FADE_UP_VISIBLE

  const handleCardClick = () => {
    onSelect?.(project)
  }

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!interactive) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect?.(project)
    }
  }

  return (
    <article
      id={variant === 'projects' ? project.id : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-haspopup={interactive ? 'dialog' : undefined}
      aria-label={interactive ? `View details for ${project.title}` : undefined}
      aria-describedby={interactive ? descriptionId : undefined}
      onClick={interactive ? handleCardClick : undefined}
      onKeyDown={interactive ? handleCardKeyDown : undefined}
      className={`project-card-wrapper relative flex ${
        isHome ? 'w-full' : 'h-full scroll-mt-24'
      } ${interactive ? 'cursor-pointer focus-visible:outline-offset-4' : ''}`}
    >
      <motion.div
        initial={reduceMotion ? false : entranceHidden}
        animate={
          !reduceMotion && entranceOnMount ? entranceVisible : undefined
        }
        whileInView={
          !reduceMotion && !entranceOnMount ? entranceVisible : undefined
        }
        viewport={entranceOnMount ? undefined : { once: true, amount: 0.15 }}
        transition={
          dropIn
            ? {
                type: 'spring',
                stiffness: 300,
                damping: 26,
                mass: 0.8,
                delay: entranceDelay,
              }
            : {
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
                delay: entranceDelay,
              }
        }
        className="relative flex h-full w-full flex-col"
      >
        <motion.div
          initial={false}
          animate={
            reduceMotion ? undefined : { rotate: restingRotate, y: 0, scale: 1 }
          }
          whileHover={
            !reduceMotion && interactive
              ? { rotate: 0, y: -3, scale: 1.01 }
              : undefined
          }
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'center 35%' }}
          className="relative flex h-full w-full flex-col"
        >
        {!isHome && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 left-1/2 z-[2] -ml-[35px] h-5 w-[70px]"
            style={{
              background: tape,
              transform: `rotate(${project.tapeRotateDeg}deg)`,
            }}
          />
        )}

        <div className="project-card-frame relative flex w-full flex-1 flex-col overflow-hidden text-left">
          {isHome && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 artboard-pattern opacity-[0.04]"
            />
          )}
          <div
            role="img"
            aria-label={project.screenshotAriaLabel}
            className={`project-card-media relative flex items-center justify-center overflow-hidden border-b-2 border-[#2A1D1A] text-[11px] font-bold uppercase tracking-[0.18em] ${
              isHome ? 'h-[112px] sm:h-[122px]' : 'aspect-[16/10]'
            }`}
            style={{
              background: stripe.background,
              color: stripe.textColor,
            }}
          >
            {screenshotPreview && (
              <img
                src={screenshotPreview}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full bg-[#F2E5C6] object-contain"
              />
            )}
            {isHome && (
              <>
                <KhmerOrnament className="absolute left-2 top-2 h-5 w-5 text-[#2A1D1A]/30" />
                <KhmerOrnament className="absolute right-2 top-2 h-5 w-5 -scale-x-100 text-[#2A1D1A]/30" />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-2 border-t border-[#2A1D1A]/10"
                />
              </>
            )}
            <span
              className={`font-hand absolute left-2.5 top-2.5 z-[1] border-2 border-[#2A1D1A] bg-[#F2E5C6] px-2 py-[1px] font-normal leading-[1.2] tracking-normal text-[#2A1D1A] ${
                isHome ? 'text-[16px]' : 'text-[18px]'
              }`}
            >
              {project.number}
            </span>
            {!screenshotPreview && (
              <span className="relative z-[1]">Screenshot</span>
            )}
          </div>

          <div
            className={`flex flex-1 flex-col ${
              isHome ? 'px-4 pb-4 pt-3.5' : 'px-5 pb-5 pt-[18px]'
            }`}
          >
            <TitleTag
              className={`font-hand m-0 flex flex-wrap items-center gap-x-3 gap-y-1 font-bold leading-none ${
                isHome ? 'text-[26px] sm:text-[28px]' : 'text-[32px] sm:text-[36px]'
              }`}
            >
              <span>{project.title}</span>
              <ProjectStatusTag
                status={project.status}
                className={`relative -top-[1px] text-[11px] ${
                  isHome ? 'px-2 py-[2px]' : 'px-2.5 py-[3px]'
                }`}
              />
            </TitleTag>

            <div
              className={`text-[11px] font-bold uppercase tracking-[0.14em] text-[#2A1D1A] ${
                isHome ? 'mt-1' : 'mt-1.5'
              }`}
            >
              {project.subtitle}
            </div>

            {project.roleAndYear && !isHome && (
              <div className="mt-1.5 text-[12.5px] font-medium text-[#2A1D1A]">
                {noOrphan(project.roleAndYear)}
              </div>
            )}

            <p
              id={descriptionId}
              className={`text-[14px] ${
                isHome
                  ? 'mt-2.5 leading-[1.4] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:4] overflow-hidden'
                  : 'mt-3.5 leading-[1.5]'
              }`}
            >
              {noOrphan(project.description)}
            </p>

            <div
              className={`flex flex-wrap ${
                isHome ? 'mt-3 gap-1.5' : 'mt-4 gap-2'
              }`}
            >
              {(isHome ? project.tags.slice(0, 3) : project.tags).map((tag, index) => (
                <span
                  key={tag}
                  className={`border-[1.5px] border-[#2A1D1A] text-[11px] font-bold ${
                    isHome ? 'px-2 py-[2px]' : 'px-2.5 py-[3px]'
                  }`}
                  style={{ borderRadius: TAG_RADII[index % TAG_RADII.length] }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div
              className={`mt-auto flex flex-wrap ${
                isHome
                  ? 'gap-x-4 gap-y-1.5 pt-3.5'
                  : 'gap-x-6 gap-y-2 pt-5'
              }`}
            >
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="txt-link inline-flex min-h-[36px] items-center text-[13px] font-bold sm:min-h-0"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        </motion.div>
      </motion.div>
    </article>
  )
}
