import { useState } from 'react'
import { noOrphan } from '../lib/noOrphan'
import { featuredProjects, type ProjectItem } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'

type BoardSlot = {
  project: ProjectItem
  rotate: number
  pin: 'pink' | 'teal' | 'dark'
  className?: string
}

const BOARD_SLOTS: BoardSlot[] = [
  {
    project: featuredProjects[0],
    rotate: -1,
    pin: 'pink',
    className: 'sm:mt-4 lg:mt-6',
  },
  {
    project: featuredProjects[1],
    rotate: 0.8,
    pin: 'teal',
    className: 'sm:-mt-1 lg:-mt-3',
  },
  {
    project: featuredProjects[2],
    rotate: -0.7,
    pin: 'dark',
    className:
      'sm:col-span-2 sm:mx-auto sm:mt-5 sm:w-full sm:max-w-[340px] lg:col-span-1 lg:mt-8 lg:max-w-none',
  },
]

function Pin({ color }: { color: 'pink' | 'teal' | 'dark' }) {
  const fill =
    color === 'pink' ? '#D9457F' : color === 'teal' ? '#3E93A5' : '#2A1D1A'
  return (
    <span
      aria-hidden="true"
      className="absolute -top-2 left-1/2 z-20 -ml-2 h-4 w-4 rounded-full border-2 border-[#2A1D1A] shadow-[1px_2px_0_rgba(42,29,26,0.25)]"
      style={{ background: fill }}
    >
      <span className="absolute left-[3px] top-[2px] h-1.5 w-1.5 rounded-full bg-white/45" />
    </span>
  )
}

/** Corkboard-inspired artboard with the three featured projects. */
export function FeaturedArtboard() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)

  return (
    <>
      <div className="mx-auto mt-12 w-full max-w-[1080px] sm:mt-16">
        <div className="corkboard-frame relative overflow-hidden rounded-[2px] border-[10px] border-[#6B4A2F] shadow-[0_10px_0_rgba(42,29,26,0.12),0_18px_40px_rgba(42,29,26,0.18)] sm:border-[14px]">
          <div className="corkboard-surface relative px-3.5 pb-7 pt-8 sm:px-7 sm:pb-9 sm:pt-10 lg:px-10 lg:pb-11">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 corkboard-grain" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 corkboard-vignette" />

            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full sm:h-20"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
            >
              <path
                d="M0,18 C140,70 260,70 400,42 C540,14 680,14 820,42 C960,70 1080,70 1200,20"
                fill="none"
                stroke="rgba(42,29,26,0.35)"
                strokeWidth="2"
              />
              {[90, 210, 330, 450, 570, 690, 810, 930, 1050].map((x, i) => {
                const y = [52, 58, 42, 28, 24, 28, 42, 58, 52][i]
                return (
                  <g key={x}>
                    <line x1={x} y1={y - 10} x2={x} y2={y} stroke="rgba(42,29,26,0.28)" strokeWidth="1.5" />
                    <circle cx={x} cy={y + 5} r="5.5" fill="#F2E5C6" opacity="0.92" />
                    <circle cx={x} cy={y + 5} r="9" fill="#F2E5C6" opacity="0.14" />
                  </g>
                )
              })}
            </svg>

            <div className="relative">
              <div className="mb-6 flex items-center justify-center sm:mb-8">
                <div className="rotate-[-1deg] border-2 border-[#2A1D1A] bg-[#F2E5C6] px-4 py-1.5 shadow-[3px_3px_0_rgba(42,29,26,0.18)]">
                  <p className="font-hand text-[28px] font-bold leading-none text-[#2A1D1A] sm:text-[32px]">
                    {noOrphan('featured work')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:items-start sm:gap-6 lg:grid-cols-3 lg:gap-7">
                {BOARD_SLOTS.map((slot) => (
                  <div key={slot.project.id} className={`min-w-0 ${slot.className ?? ''}`}>
                    <div
                      className="relative h-full"
                      style={{ transform: `rotate(${slot.rotate}deg)` }}
                    >
                      <Pin color={slot.pin} />
                      <ProjectCard
                        project={slot.project}
                        variant="home"
                        restingRotateDeg={slot.rotate}
                        onSelect={setActiveProject}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  )
}
