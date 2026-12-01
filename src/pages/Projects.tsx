import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { Reveal } from '../components/Reveal'
import { Squiggle } from '../components/Squiggle'
import { noOrphan } from '../lib/noOrphan'
import { allProjects, type ProjectItem } from '../data/projects'

/** Stable heading targets so opening a modal never replays the entrance. */
const HEADING_HIDDEN = { opacity: 0, scale: 1.06 }
const HEADING_VISIBLE = { opacity: 1, scale: 1 }

/** Projects page: the full editorial project list plus the in-progress placeholder. */
export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    document.title = 'Projects — thebdey'
  }, [])

  return (
    <>
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="relative z-10 flex scroll-mt-24 flex-1 flex-col items-center px-5 pb-20 pt-16 text-center sm:px-10 sm:pb-28 sm:pt-24 lg:pb-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#F2E5C6]/35" />
        <svg aria-hidden="true" className="pointer-events-none absolute bottom-10 left-[8%] hidden h-5 w-5 text-[#D9457F]/70 md:block" viewBox="0 0 24 24">
          <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="currentColor" stroke="#2A1D1A" strokeWidth="1.5" />
        </svg>
        <svg aria-hidden="true" className="pointer-events-none absolute bottom-8 right-[10%] hidden h-4 w-4 text-[#3E93A5]/70 sm:block" viewBox="0 0 24 24">
          <path d="M12 3 V21 M3 12 H21" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      <motion.div
        className="relative flex flex-col items-center"
        initial={reduceMotion ? false : HEADING_HIDDEN}
        animate={reduceMotion ? undefined : HEADING_VISIBLE}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="absolute -left-6 top-2 sm:-left-[52px]"
        >
          <path
            d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z"
            fill="#D9457F"
            stroke="#2A1D1A"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          width="24"
          height="24"
          viewBox="0 0 22 22"
          aria-hidden="true"
          className="absolute -right-5 -top-1.5 sm:-right-10"
        >
          <circle
            cx="11"
            cy="11"
            r="7"
            fill="none"
            stroke="#3E93A5"
            strokeWidth="3"
          />
        </svg>

        <h1
          id="projects-heading"
          className="font-hand -rotate-[1deg] text-[clamp(42px,13vw,52px)] font-bold leading-none text-[#2A1D1A] sm:text-[clamp(52px,7.5vw,86px)]"
        >
          {noOrphan('all the projects')}
        </h1>
        <Squiggle width={280} height={18} className="mt-2.5 h-auto w-[min(280px,80vw)]" />
        <p className="font-hand mt-5 max-w-[500px] text-[24px] font-medium leading-[1.25] text-[#2A1D1A] sm:text-[26px]">
          {noOrphan('Five projects, with code and demos where I have them.')}
        </p>
      </motion.div>

      <div className="mt-24 grid w-full max-w-[1040px] grid-cols-1 items-stretch gap-x-8 gap-y-14 sm:mt-32 md:grid-cols-2 lg:mt-40 lg:grid-cols-3">
        {allProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            variant="projects"
            onSelect={setActiveProject}
            entranceDelay={reduceMotion ? 0 : 0.12 + index * 0.06}
            entrance="mount"
            entranceEffect="drop-in"
          />
        ))}

        <Reveal className="h-full" delay={reduceMotion ? 0 : 0.12 + allProjects.length * 0.06}>
          <article className="flex h-full" style={{ transform: 'rotate(0.6deg)' }}>
            <div className="flex min-h-[320px] w-full flex-col items-center justify-center gap-3.5 border-[3px] border-dashed border-[#2A1D1A] p-6 text-center">
              <svg
                width="44"
                height="44"
                viewBox="0 0 44 44"
                aria-hidden="true"
              >
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="none"
                  stroke="#2A1D1A"
                  strokeWidth="3"
                  strokeDasharray="5 6"
                />
                <path
                  d="M22 13 V31 M13 22 H31"
                  stroke="#D9457F"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <h2 className="font-hand m-0 text-[34px] font-bold leading-[1.05]">
                {noOrphan("next one's still cooking")}
              </h2>
            </div>
          </article>
        </Reveal>
      </div>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </section>
    </>
  )
}
