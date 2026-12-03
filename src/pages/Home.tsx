import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Camera, Database, Terminal } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { noOrphan } from '../lib/noOrphan'
import { FeaturedArtboard } from '../components/FeaturedArtboard'
import { FloatingMark, HeroNameplate } from '../components/HeroDecorations'
import { Polaroid } from '../components/Polaroid'
import { Reveal } from '../components/Reveal'
import { Squiggle } from '../components/Squiggle'

interface ChipProps {
  children: ReactNode
  background: string
  color: string
  shadow: string
  rotate: number
  radius: string
  icon?: boolean
}

function Chip({
  children,
  background,
  color,
  shadow,
  rotate,
  radius,
  icon = false,
}: ChipProps) {
  return (
    <span
      aria-hidden={icon || undefined}
      className={`inline-flex items-center justify-center border-2 border-[#2A1D1A] ${
        icon
          ? 'h-8 w-9'
          : 'px-4 py-1.5 text-[12px] font-bold tracking-[0.04em] sm:text-[13px]'
      }`}
      style={{
        background,
        color,
        borderRadius: radius,
        boxShadow: `3px 3px 0 ${shadow}`,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      {children}
    </span>
  )
}

/** Homepage: hero nameplate, personal introduction, and three featured projects. */
export function Home() {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    document.title = 'thebdey — Backend Developer'
  }, [])

  return (
    <>
      {/* Hero */}
      <section
        id="hero"
        aria-labelledby="hero-name"
        className="relative z-10 flex scroll-mt-24 flex-col items-center px-5 pb-16 pt-7 text-center sm:px-10 sm:pb-40 sm:pt-12"
      >
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-[14px] font-bold uppercase tracking-[0.28em] sm:mb-12 sm:text-[15px]"
        >
          {noOrphan('My name is')}
        </motion.p>
        <HeroNameplate />
        <div className="relative mt-12 max-w-[720px] px-3 sm:mt-14 sm:px-0">
          <FloatingMark
            className="-left-2 -top-4 text-[#D9457F] sm:-left-8 sm:-top-5"
            initialRotate={-8}
            animate={{ y: [0, -3, 0], rotate: [-8, -2, -8] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="currentColor" stroke="#2A1D1A" strokeWidth="1.5" />
            </svg>
          </FloatingMark>
          <FloatingMark
            className="-right-2 top-0 text-[#3E93A5] sm:-right-7 sm:-top-2"
            initialRotate={10}
            animate={{ y: [0, -2, 0], rotate: [10, 16, 10] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2 L13.8 8.8 L21 9.2 L15.2 13.4 L17.2 20.2 L12 16 L6.8 20.2 L8.8 13.4 L3 9.2 L10.2 8.8 Z" fill="currentColor" stroke="#2A1D1A" strokeWidth="1.2" />
            </svg>
          </FloatingMark>
          <FloatingMark
            className="-bottom-5 right-8 text-[#2A1D1A] sm:-bottom-6 sm:right-12"
            initialRotate={0}
            animate={{ y: [0, 2, 0], rotate: [0, -6, 0] }}
            transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          >
            <svg width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden="true">
              <path d="M1 5.5C4 2.5 7 2.5 10 5.5C13 8.5 16 8.5 21 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </FloatingMark>
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
            className="font-hand text-balance text-[clamp(31px,3.6vw,42px)] font-bold leading-[1.12] text-[#2A1D1A]"
          >
            {noOrphan('Games got me into code.')}
          </motion.h2>
        </div>
      </section>

      {/* Introduction */}
      <section id="about-preview" aria-labelledby="intro-heading" className="relative z-10 scroll-mt-24 px-4 pt-16 sm:px-8 sm:pt-40 lg:px-10 lg:pt-52">
        <Reveal
          data-nav-anchor
          className="mx-auto flex w-full max-w-[1140px] flex-col items-center gap-9 sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)_minmax(0,1fr)] sm:items-center sm:gap-x-6 lg:gap-x-10 xl:gap-x-14"
        >
          <div className="flex min-w-0 max-w-[560px] flex-col items-center justify-self-center px-1 text-center sm:col-start-2 sm:row-start-1 sm:px-2">
            <span
              id="intro-heading"
              className="font-hand inline-block -rotate-1 border-2 border-[#2A1D1A] px-3.5 pb-1 pt-0.5 text-[24px] font-bold leading-[1.1]"
            >
              hi there
            </span>

            <p className="font-hand mt-6 text-[clamp(22px,3vw,26px)] font-medium leading-[1.3] text-[#2A1D1A]">
              {noOrphan("I'm a")}
              {'\u00A0'}
              <span className="highlight-pink">{noOrphan('backend developer')}</span>{' '}
              {noOrphan(
                "in Phnom Penh, finishing my degree in early 2027. I'm available for work now and open to any role, backend preferred.",
              )}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-3">
              <Chip
                background="#B02B65"
                color="#F2E5C6"
                shadow="#2A1D1A"
                rotate={-0.8}
                radius="12px 5px 14px 6px / 6px 12px 5px 14px"
              >
                Backend
              </Chip>
              <Chip
                background="#F2E5C6"
                color="#2A1D1A"
                shadow="#2A1D1A"
                rotate={0.8}
                radius="6px 12px 5px 12px / 12px 5px 12px 6px"
                icon
              >
                <Database size={20} strokeWidth={2} />
              </Chip>
              <Chip
                background="#3E93A5"
                color="#2A1D1A"
                shadow="#2A1D1A"
                rotate={0.6}
                radius="6px 13px 5px 12px / 12px 6px 13px 5px"
              >
                PostgreSQL
              </Chip>
              <Chip
                background="#F2E5C6"
                color="#2A1D1A"
                shadow="#2A1D1A"
                rotate={-0.9}
                radius="12px 5px 12px 6px / 5px 12px 6px 12px"
                icon
              >
                <Terminal size={20} strokeWidth={2} />
              </Chip>
              <Chip
                background="#2A1D1A"
                color="#F2E5C6"
                shadow="#D9457F"
                rotate={0.7}
                radius="13px 6px 12px 5px / 5px 13px 6px 12px"
              >
                FastAPI &amp; Laravel
              </Chip>
              <Chip
                background="#F2E5C6"
                color="#2A1D1A"
                shadow="#2A1D1A"
                rotate={-0.6}
                radius="5px 12px 6px 13px / 13px 5px 12px 6px"
              >
                Photography
              </Chip>
              <Chip
                background="#D9457F"
                color="#2A1D1A"
                shadow="#2A1D1A"
                rotate={0.9}
                radius="6px 12px 6px 12px / 12px 6px 12px 5px"
                icon
              >
                <Camera size={20} strokeWidth={2} />
              </Chip>
            </div>
          </div>

          <div className="flex items-start justify-center gap-4 min-[380px]:gap-7 sm:contents">
            <div className="flex justify-center self-end pb-1 sm:col-start-1 sm:row-start-1 sm:pb-2 lg:pb-0 lg:pt-16">
              <Polaroid
                label="Photo 1"
                caption={noOrphan('me, off duty')}
                src="/assets/profile/polaroid.webp"
                alt="Phal in a photo booth, hand in his hair"
                theme="teal"
                rotate={-0.9}
                tapeRotate={-0.7}
                className="w-[clamp(108px,24vw,184px)] max-w-[184px]"
              />
            </div>

            <div className="mt-3 flex justify-center self-start sm:col-start-3 sm:row-start-1 sm:-mt-10 lg:-mt-20">
              <Polaroid
                label="Photo 2"
                caption={noOrphan('my desk, most nights')}
                src="/assets/profile/polaroid_2.webp"
                alt="A monitor and laptop on a dark desk with code editor windows open, lit mechanical keyboard in front"
                theme="pink"
                rotate={0.9}
                tapeRotate={0.7}
                aspect="4 / 3"
                className="w-[136px] max-w-[240px] min-[380px]:w-[150px] md:w-[180px] lg:w-[240px]"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Featured projects */}
      <section
        id="featured-projects"
        aria-labelledby="featured-heading"
        className="relative z-10 mt-24 scroll-mt-24 px-5 pb-24 sm:mt-56 sm:px-10 sm:pb-44 lg:mt-64 lg:pb-52"
      >
        <div className="mx-auto flex max-w-[1040px] flex-col items-center">
          <Reveal className="flex flex-col items-center text-center">
            <h2
              id="featured-heading"
              className="font-hand text-[clamp(36px,4.5vw,52px)] font-bold leading-none text-[#2A1D1A]"
            >
              things I&apos;ve built
            </h2>
            <Squiggle width={210} height={16} className="mt-1.5" />
            <p className="font-hand mt-4 text-[22px] font-medium leading-[1.2] text-[#2A1D1A] sm:text-[24px]">
              {noOrphan('three things I built this year. the rest are')}{' '}
              <Link
                to="/projects"
                className="txt-link border-b-2 border-[#2A1D1A]"
              >
                {noOrphan('on the projects page')}
              </Link>
              .
            </p>
          </Reveal>

          <FeaturedArtboard />
        </div>
      </section>
    </>
  )
}
