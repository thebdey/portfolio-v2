import { motion, useReducedMotion } from 'motion/react'
import { noOrphan } from '../../lib/noOrphan'
import { PortfolioIdCard } from '../PortfolioIdCard'
import { CameraTile, Ring, Sparkle } from './Decorations'
import { DraggableNote } from './DraggableNote'
import { EASE_OUT } from './motion'

const FIRST_PARAGRAPH =
  "I'm Phal Chhoeunthebdey. I'm a backend developer in Phnom Penh. I finish my software engineering degree at BELTEI in early 2027, and I'm available for work now."
const SECOND_PARAGRAPH =
  "Games came first. I found out game development was a real job when I was a kid, and I wanted to make one of my own. I couldn't code yet, so I made the visual parts instead: posters, visualizers, gaming montages. That pulled me into graphic design and visual effects. When I finished high school, I enrolled in software engineering at BELTEI, where I finally got into coding. C++ was the first language that clicked."
const THIRD_PARAGRAPH =
  "At MOSVY I take photos and sort out the odd IT problem. That's where the report tool came from. I also like system design and MIS, and I'm learning to work with AI, mostly for the boring parts."

const [thirdBefore, thirdAfter] = THIRD_PARAGRAPH.split(' and sort out')

/** Two-column opening: headline, exact copy, and the hanging card. */
export function Intro() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="intro"
      data-nav-anchor
      aria-label="Introduction"
      className="relative z-10 px-5 pb-6 pt-0 sm:px-10"
    >
      <div className="mx-auto grid w-full max-w-[1000px] grid-cols-1 gap-y-10 min-[960px]:grid-cols-[minmax(0,500px)_340px] min-[960px]:items-center min-[960px]:justify-center min-[960px]:gap-x-24">
        <div
          data-nav-anchor
          data-intro-text
          className="relative flex w-full max-w-[500px] min-w-0 flex-col items-start justify-self-center min-[960px]:justify-self-start"
        >
          <div data-intro-headline className="relative w-full pt-1.5">
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-[-30px]"
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.15, 1], rotate: [0, 5, 0] }
              }
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Sparkle size={24} reduceMotion={reduceMotion} />
            </motion.div>

            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-[42px] top-[-24px]"
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.12, 1], rotate: [0, -6, 0] }
              }
              transition={{
                duration: 4.1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Ring size={18} reduceMotion={reduceMotion} />
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: reduceMotion ? 0 : 0.05,
                ease: EASE_OUT,
              }}
            >
              <h1 className="font-hand m-0 origin-left -rotate-[1deg] text-[clamp(38px,4vw,52px)] font-bold leading-[1.1] [text-wrap:balance]">
                {noOrphan(
                  'I still want to make games. I just ended up on the backend first.',
                )}
              </h1>
            </motion.div>
          </div>

          <motion.div
            aria-hidden="true"
            data-marker-bar
            className="mt-4 h-1.5 w-[120px] max-w-full origin-left rounded-[3px] bg-[#D9457F]"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={reduceMotion ? undefined : { scaleX: 1 }}
            transition={{
              duration: 0.5,
              delay: reduceMotion ? 0 : 0.15,
              ease: EASE_OUT,
            }}
          />

          <div
            data-intro-copy
            className="mt-7 flex w-full max-w-[470px] flex-col gap-[18px]"
          >
            <motion.p
              className="m-0 w-full text-[16px] font-medium leading-[1.7] text-[#2A1D1A] sm:text-[18px]"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: reduceMotion ? 0 : 0.25,
                ease: EASE_OUT,
              }}
            >
              {noOrphan(FIRST_PARAGRAPH)}
            </motion.p>

            <motion.p
              className="m-0 w-full text-[16px] font-medium leading-[1.7] text-[#2A1D1A] sm:text-[18px]"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: reduceMotion ? 0 : 0.35,
                ease: EASE_OUT,
              }}
            >
              {noOrphan(SECOND_PARAGRAPH)}
            </motion.p>

            <motion.p
              className="m-0 w-full text-[16px] font-medium leading-[1.7] text-[#2A1D1A] sm:text-[18px]"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: reduceMotion ? 0 : 0.45,
                ease: EASE_OUT,
              }}
            >
              {noOrphan(thirdBefore)} <CameraTile />{' '}
              {noOrphan(`and sort out${thirdAfter}`)}
            </motion.p>
          </div>
        </div>

        <div
          data-intro-card-col
          className="relative mx-auto w-full max-w-[400px] justify-self-center [&_figure>p]:hidden min-[960px]:w-[340px] min-[960px]:max-w-none"
        >
          <div className="relative z-[1]">
            <PortfolioIdCard />
          </div>

          <DraggableNote className="relative mx-auto mt-[88px] w-max min-[960px]:absolute min-[960px]:right-0 min-[960px]:top-[34px] min-[960px]:mx-0 min-[960px]:mt-0 min-[960px]:origin-top-right min-[960px]:scale-[0.6] min-[1280px]:left-[calc(100%+6px)] min-[1280px]:right-auto min-[1280px]:origin-top-left min-[1280px]:scale-[0.65] min-[1440px]:scale-100" />
        </div>
      </div>
    </section>
  )
}
