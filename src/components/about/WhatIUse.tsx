import { motion, useReducedMotion } from 'motion/react'
import { Database, Monitor, Server } from 'lucide-react'
import { noOrphan } from '../../lib/noOrphan'
import {
  sideChips,
  stackLayers,
  type ChipItem,
  type ChipMark,
  type StackLayer,
} from '../../data/about'
import { Sparkle, Ring } from './Decorations'
import { BRAND_MARKS } from './brandMarks'
import { SectionHeading } from './SectionHeading'
import { EASE_OUT, riseIn, type ReduceMotion } from './motion'

function ChipMarkIcon({ mark }: { mark: ChipMark }) {
  const brand = BRAND_MARKS[mark]

  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block' }}
    >
      <path d={brand.path} fill={brand.color} />
    </svg>
  )
}

function Chip({
  chip,
  index,
  reduceMotion,
}: {
  chip: ChipItem
  index: number
  reduceMotion: ReduceMotion
}) {
  return (
    <motion.span
      role="img"
      aria-label={chip.label}
      title={chip.label}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.82 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      whileHover={
        reduceMotion
          ? undefined
          : { rotate: [0, -3, 3, 0], transition: { duration: 0.4, delay: 0 } }
      }
      transition={{
        duration: 0.35,
        delay: reduceMotion ? 0 : index * 0.045,
        ease: EASE_OUT,
      }}
      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border-2 border-[#2A1D1A] bg-[#F2E5C6] shadow-[3px_3px_0_#2A1D1A]"
    >
      <ChipMarkIcon mark={chip.mark} />
    </motion.span>
  )
}

function LayerCard({
  layer,
  index,
  reduceMotion,
}: {
  layer: StackLayer
  index: number
  reduceMotion: ReduceMotion
}) {
  const Icon = layer.icon === 'monitor' ? Monitor : layer.icon === 'server' ? Server : Database
  const chips = layer.chips.map((chip, chipIndex) => ({
    chip,
    delayIndex: index * 3 + chipIndex,
  }))

  return (
    <motion.div
      data-layer
      {...riseIn(reduceMotion, index * 0.1, 26, 0.3)}
      className="relative"
    >
      <motion.div
        animate={{ rotate: layer.rotate }}
        whileHover={
          reduceMotion ? undefined : { rotate: 0, y: -4, scale: 1.005 }
        }
        transition={{ duration: 0.25, ease: EASE_OUT }}
        className="relative border-2 border-[#2A1D1A] bg-[#F2E5C6] shadow-[6px_6px_0_#2A1D1A]"
      >
        <div className="relative flex flex-wrap items-center gap-x-[26px] gap-y-3 px-[26px] pb-5 pt-[24px]">
          <span
            aria-hidden="true"
            className="font-hand absolute right-4 top-2.5 text-[22px] font-bold opacity-45"
          >
            {layer.number}
          </span>

          <div className="flex w-[200px] max-w-full shrink-0 items-center gap-[14px]">
            <motion.span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#2A1D1A] shadow-[3px_3px_0_#2A1D1A]"
              style={{ backgroundColor: layer.tile }}
              initial={{ rotate: -4 }}
              animate={{ rotate: -4 }}
              whileHover={reduceMotion ? undefined : { rotate: 4 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              <Icon size={26} strokeWidth={2} color="#2A1D1A" />
            </motion.span>
            <div>
              <h3 className="font-hand m-0 text-[32px] font-bold leading-none">
                {layer.title}
              </h3>
              <p className="mb-0 mt-[3px] text-[13px] font-medium opacity-80">
                {noOrphan(layer.subtitle)}
              </p>
            </div>
          </div>

          <div className="flex min-w-0 flex-1 basis-full flex-wrap items-center gap-4 pt-2 sm:basis-[300px] sm:gap-5 sm:pt-3">
            {chips.map(({ chip, delayIndex }) => (
              <Chip
                key={chip.label}
                chip={chip}
                index={delayIndex}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function FlowArrow() {
  return (
    <div
      aria-hidden="true"
      className="font-hand flex h-[52px] items-center justify-center gap-3 text-[22px] font-medium"
    >
      <span>request</span>
      <svg width={22} height={30} viewBox="0 0 22 30">
        <path
          d="M11 2 V26 M4 19 L11 27 L18 19"
          fill="none"
          stroke="#2A1D1A"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg width={22} height={30} viewBox="0 0 22 30">
        <path
          d="M11 28 V4 M4 11 L11 3 L18 11"
          fill="none"
          stroke="#2A1D1A"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>response</span>
    </div>
  )
}

/** Three stacked layers from the screen down to storage. */
export function WhatIUse() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="stack"
      data-nav-anchor
      aria-labelledby="about-stack-heading"
      className="relative z-10 px-5 pb-0 pt-24 sm:px-10 sm:pt-44 xl:pr-24"
    >
      <div className="mx-auto w-full max-w-[1000px]">
        <SectionHeading
          id="about-stack-heading"
          title="what I use"
          rotate={-1.5}
          sparkle={{ side: 'right', size: 26, top: -4 }}
          ring={{ side: 'left', size: 20, top: 30 }}
          subtitle="from the screen down to the database"
          subtitleSize={26}
          reduceMotion={reduceMotion}
        />

        <div className="relative mx-auto mt-[52px] w-full max-w-[760px]">
          <Sparkle
            size={20}
            color="#3E93A5"
            className="pointer-events-none absolute -left-2 -top-7 opacity-80 sm:-left-8"
            reduceMotion={reduceMotion}
            twinkle
          />
          <Sparkle
            size={18}
            className="pointer-events-none absolute -right-2 bottom-[90px] opacity-70 sm:-right-12"
            reduceMotion={reduceMotion}
            twinkle
          />
          <Ring
            size={18}
            className="pointer-events-none absolute -right-2 top-2 opacity-50 sm:-right-10"
            reduceMotion={reduceMotion}
            float
          />

          <div className="flex flex-col gap-y-1">
            {stackLayers.map((layer, index) => (
              <div key={layer.number}>
                {index > 0 && <FlowArrow />}
                <LayerCard
                  layer={layer}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              </div>
            ))}
          </div>

          <motion.div
            {...riseIn(reduceMotion, 0.35, 18, 0.2)}
            className="mt-10"
          >
            <div
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-2 border-dashed border-[#2A1D1A] bg-[rgba(242,229,198,0.35)] px-5 pb-4 pt-4 sm:gap-y-2 sm:px-6 sm:pb-3"
              style={{ transform: 'rotate(0.4deg)' }}
            >
              <span className="font-hand text-[28px] font-bold">
                off to the side
              </span>
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                {sideChips.map((chip, index) => (
                  <Chip
                    key={chip.label}
                    chip={chip}
                    index={index + 9}
                    reduceMotion={reduceMotion}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
