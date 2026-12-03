import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { useEffect, useRef } from 'react'
import { noOrphan } from '../../lib/noOrphan'
import { pathStops, type PathStop } from '../../data/about'
import { SectionHeading } from './SectionHeading'
import { EASE_OUT, riseIn, type ReduceMotion } from './motion'

const ROW_HEIGHT = 204
const TICKET_HEIGHT = 170
const MARKER_SIZE = 28
const MARKER_CENTER = TICKET_HEIGHT / 2
const MARKER_TOP = MARKER_CENTER - MARKER_SIZE / 2
const RAIL_BOTTOM = ROW_HEIGHT - MARKER_CENTER

function Marker({
  stop,
  index,
  reduceMotion,
}: {
  stop: PathStop
  index: number
  reduceMotion: ReduceMotion
}) {
  const base =
    'absolute z-10 h-7 w-7 rounded-full border-[3px] border-[#2A1D1A] shadow-[2px_2px_0_#2A1D1A]'
  const fill = stop.marker === 'pink' ? 'bg-[#D9457F]' : 'bg-[#F2E5C6]'

  return (
    <motion.span
      aria-hidden="true"
      className={`${base} ${fill}`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.7 }}
      transition={{
        type: 'spring',
        stiffness: 420,
        damping: 18,
        delay: reduceMotion ? 0 : index * 0.06,
      }}
    />
  )
}

function Ticket({
  stop,
  index,
  reduceMotion,
}: {
  stop: PathStop
  index: number
  reduceMotion: ReduceMotion
}) {
  const isLeft = stop.side === 'left'
  const yearLines = stop.year.split(' ')

  const stubBorder =
    stop.side === 'right'
      ? 'border-l-2 border-dashed border-[#2A1D1A]'
      : 'border-l-2 border-dashed border-[#2A1D1A] md:border-l-0 md:border-r-2'
  const notchSide =
    stop.side === 'right'
      ? 'left-[-9px]'
      : 'left-[-9px] md:left-auto md:right-[-9px]'
  return (
    <motion.li
      data-ticket
      className="relative grid min-h-[204px] grid-cols-1 pl-9 sm:pl-10 md:grid-cols-[minmax(0,1fr)_70px_minmax(0,1fr)] md:pl-0"
    >
      {/* Mobile rail marker and dotted join. */}
      <div
        className="pointer-events-none absolute left-[2px] h-7 w-7 sm:left-[6px] md:hidden"
        style={{ top: MARKER_TOP }}
      >
        <Marker stop={stop} index={index} reduceMotion={reduceMotion} />
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[30px] w-[14px] border-t-[3px] border-dotted border-[rgba(42,29,26,0.6)] sm:left-[36px] sm:w-[24px] md:hidden"
        style={{ top: MARKER_CENTER }}
      />

      {/* Desktop rail cell, connector, and marker. */}
      <div className="relative hidden md:col-start-2 md:row-start-1 md:block">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute w-[34px] border-t-[3px] border-dotted border-[rgba(42,29,26,0.6)]"
          style={{
            top: MARKER_CENTER,
            ...(isLeft ? { right: '50%' } : { left: '50%' }),
          }}
        />
        <div
          className="absolute left-1/2 h-7 w-7 -translate-x-1/2"
          style={{ top: MARKER_TOP }}
        >
          <Marker stop={stop} index={index} reduceMotion={reduceMotion} />
        </div>
      </div>

      <motion.div
        {...riseIn(
          reduceMotion,
          index * 0.08,
          40,
          0.35,
        )}
        initial={reduceMotion ? false : { opacity: 0, x: isLeft ? -40 : 40 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
        className={`${
          isLeft ? 'md:col-start-1' : 'md:col-start-3'
        } md:row-start-1`}
      >
        <motion.div
          whileHover={
            reduceMotion
              ? undefined
              : { y: -4, rotate: isLeft ? -0.5 : 0.5 }
          }
          transition={{ duration: 0.22, ease: EASE_OUT }}
          className="relative flex min-h-[170px] w-full max-w-[435px] border-2 border-[#2A1D1A] bg-[#F2E5C6] shadow-[5px_5px_0_#2A1D1A]"
        >
          <motion.div
            whileHover={reduceMotion ? undefined : { x: 2 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className={`font-hand relative flex w-[60px] shrink-0 flex-col items-center justify-center px-1.5 text-center text-[24px] font-bold leading-[0.95] sm:w-[72px] sm:px-2 sm:text-[28px] md:w-[96px] md:text-[32px] ${
              isLeft ? 'order-first md:order-last' : 'order-first'
            } ${stubBorder}`}
            style={{ backgroundColor: stop.stub, color: stop.stubText }}
          >
            <span aria-hidden="true" className={`absolute top-[-9px] h-4 w-4 rounded-full border-2 border-[#2A1D1A] bg-[#EBD42C] ${notchSide}`} />
            <span aria-hidden="true" className={`absolute bottom-[-9px] h-4 w-4 rounded-full border-2 border-[#2A1D1A] bg-[#EBD42C] ${notchSide}`} />
            {yearLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </motion.div>

          <div
            className={`flex min-w-0 flex-1 flex-col justify-center px-3.5 py-3.5 sm:px-[22px] sm:py-[18px] ${
              isLeft ? 'order-last md:order-first' : 'order-last'
            }`}
          >
            <h3 className="m-0 text-[17px] font-bold leading-[1.3]">
              {stop.title}
            </h3>
            <p className="mb-0 mt-[5px] text-[14.5px] font-medium leading-[1.55]">
              {noOrphan(stop.body)}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.li>
  )
}

/** Alternating ticket timeline that replaces the old horizontal path. */
export function RoadSoFar() {
  const reduceMotion = useReducedMotion()
  const railRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 85%', 'end 45%'],
  })

  // Remember the furthest point reached so scrolling back up never redraws the rail.
  const furthestProgress = useMotionValue(0)
  useEffect(() => {
    const rememberFurthest = (value: number) => {
      if (value > furthestProgress.get()) furthestProgress.set(value)
    }
    rememberFurthest(scrollYProgress.get())
    return scrollYProgress.on('change', rememberFurthest)
  }, [furthestProgress, scrollYProgress])

  const solidProgress = useTransform(
    furthestProgress,
    [0, 0.78],
    [0, 1],
    { clamp: true },
  )
  return (
    <section
      id="path"
      data-nav-anchor
      aria-labelledby="about-path-heading"
      className="relative z-10 px-5 pb-0 pt-24 sm:px-10 sm:pt-44 xl:pr-24"
    >
      <div className="mx-auto w-full max-w-[980px]">
        <SectionHeading
          id="about-path-heading"
          title="the road so far"
          rotate={1.2}
          sparkle={{ side: 'left', size: 24, top: 2 }}
          subtitle="and where it goes next"
          subtitleSize={26}
          reduceMotion={reduceMotion}
        />

        <div ref={railRef} className="relative mt-12">
          {/* Rail draws forward as each stop is reached and ends at graduation. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[15px] w-1 sm:left-[19px] md:left-1/2 md:-translate-x-1/2"
            style={{ top: MARKER_CENTER, bottom: RAIL_BOTTOM }}
          >
            <motion.div
              data-solid-segment
              className="absolute inset-x-0 top-0 bg-[#2A1D1A]"
              style={{
                height: '100%',
                transformOrigin: 'top',
                scaleY: reduceMotion ? 1 : solidProgress,
              }}
            />
          </div>

          <ol className="m-0 flex list-none flex-col gap-[34px] p-0">
            {pathStops.map((stop, index) => (
              <Ticket
                key={`${stop.year}-${stop.title}`}
                stop={stop}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
