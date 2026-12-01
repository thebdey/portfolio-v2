import { motion, useReducedMotion } from 'motion/react'
import { noOrphan } from '../../lib/noOrphan'
import { PortfolioIdCard } from '../PortfolioIdCard'
import { CameraTile, Ring, Sparkle } from './Decorations'
import { DraggableNote } from './DraggableNote'
import { EASE_OUT, type ReduceMotion } from './motion'

const FIRST_PARAGRAPH =
  "I'm a final-year software engineering student at BELTEI in Phnom Penh. I graduate this December and I'm looking for an internship or a junior backend role, remote or on site."
const SECOND_PARAGRAPH =
  'I like the part of a project nobody sees: the data, the rules, how the pieces talk to each other.'
const THIRD_PARAGRAPH =
  "At the Media Department at MOSVY I take the photos and sort out the odd IT problem. That's where the report tool came from."

const [firstBefore, firstAfter] = FIRST_PARAGRAPH.split('backend')
const [thirdBefore, thirdAfter] = THIRD_PARAGRAPH.split(' and sort out')

function HighlightSweep({ reduceMotion }: { reduceMotion: ReduceMotion }) {
  return (
    <motion.span
      className="inline whitespace-nowrap px-1 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(242,229,198,0.95), rgba(242,229,198,0.95))',
        backgroundPosition: 'left center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: '100% 100%',
      }}
      initial={reduceMotion ? false : { backgroundSize: '0% 100%' }}
      animate={reduceMotion ? undefined : { backgroundSize: '100% 100%' }}
      transition={{ duration: 0.5, delay: 0.25, ease: EASE_OUT }}
    >
      backend
    </motion.span>
  )
}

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
                {noOrphan("I'd rather plan the system than style the button.")}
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
              className="m-0 w-full text-[18px] font-medium leading-[1.7] text-[#2A1D1A]"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: reduceMotion ? 0 : 0.25,
                ease: EASE_OUT,
              }}
            >
              {noOrphan(firstBefore)}
              <HighlightSweep reduceMotion={reduceMotion} />
              {noOrphan(firstAfter)}
            </motion.p>

            <motion.p
              className="m-0 w-full text-[18px] font-medium leading-[1.7] text-[#2A1D1A]"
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
              className="m-0 w-full text-[18px] font-medium leading-[1.7] text-[#2A1D1A]"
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
