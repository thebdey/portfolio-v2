import { motion, useReducedMotion } from 'motion/react'
import { noOrphan } from '../../lib/noOrphan'
import { howNotes, type HowNote } from '../../data/about'
import { SectionHeading } from './SectionHeading'
import { EASE_OUT, type ReduceMotion } from './motion'

function NoteCard({
  note,
  index,
  reduceMotion,
}: {
  note: HowNote
  index: number
  reduceMotion: ReduceMotion
}) {
  const variants = reduceMotion
    ? undefined
    : {
        hidden: { opacity: 0, y: 26, rotate: 0 },
        visible: {
          opacity: 1,
          y: 0,
          rotate: note.rotate,
          transition: { duration: 0.6, delay: index * 0.08, ease: EASE_OUT },
        },
        hover: {
          y: -4,
          rotate: note.rotate * 0.35,
          transition: { duration: 0.25, ease: EASE_OUT },
        },
      }

  return (
    <motion.article
      variants={variants}
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={reduceMotion ? undefined : 'hover'}
      style={reduceMotion ? { rotate: note.rotate } : undefined}
      className="relative min-w-0 max-w-[320px] flex-1 basis-[260px]"
    >
      <div
        aria-hidden="true"
        className="absolute -top-3.5 left-1/2 z-[2] h-6 w-[76px] -translate-x-1/2 -rotate-3"
        style={{ background: note.tape }}
      />
      <div className="h-full border-2 border-[#2A1D1A] bg-[#F2E5C6] px-5 py-6 shadow-[6px_6px_0_#2A1D1A] sm:px-[26px] sm:py-[30px]">
        <span className="font-hand text-[20px] font-bold opacity-65">
          {note.number}
        </span>
        <h3 className="font-hand mb-2.5 mt-0.5 text-[38px] font-bold leading-none">
          {note.title}
        </h3>
        <p className="m-0 text-[15px] font-medium leading-[1.55]">
          {noOrphan(note.body)}
        </p>
      </div>
    </motion.article>
  )
}

/** Three taped notes describing the working principles. */
export function HowIWork() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="how"
      data-nav-anchor
      aria-labelledby="about-how-heading"
      className="relative z-10 px-5 pb-0 pt-24 sm:px-10 sm:pt-44 xl:pr-24"
    >
      <div className="mx-auto w-full max-w-[1040px]">
        <SectionHeading
          id="about-how-heading"
          title="how I work"
          rotate={-1.5}
          underline="squiggle"
          underlineWidth={240}
          sparkle={{ side: 'left', size: 30, top: 8 }}
          ring={{ side: 'right', top: -6 }}
          reduceMotion={reduceMotion}
        />

        <div className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-12">
          {howNotes.map((note, index) => (
            <NoteCard
              key={note.number}
              note={note}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
