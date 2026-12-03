import { ArrowUp } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { noOrphan } from '../lib/noOrphan'

/** Reference-inspired paper-art footer, shared across Home and Projects. */
export function Footer() {
  const reduceMotion = useReducedMotion()
  const stripe =
    'repeating-linear-gradient(135deg, #D9457F 0px, #D9457F 14px, #F2E5C6 14px, #F2E5C6 28px, #3E93A5 28px, #3E93A5 42px, #F2E5C6 42px, #F2E5C6 56px)'

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer
      id="contact"
      className="relative z-10 overflow-hidden px-5 pb-0 pt-14 text-[#2A1D1A] sm:px-8 sm:pt-16 lg:px-10 lg:pt-[4.5rem]"
      style={{
        background:
          'repeating-conic-gradient(from 0deg at 50% 58%, #3E93A5 0deg 7deg, #4BA3B6 7deg 14deg)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-3 opacity-60 sm:h-3.5"
        style={{ background: stripe }}
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <svg width="26" height="26" viewBox="0 0 24 24" className="absolute left-[7%] top-[16%] hidden sm:block">
          <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#F2E5C6" stroke="#2A1D1A" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <svg width="16" height="16" viewBox="0 0 24 24" className="absolute left-[17%] top-[64%] hidden md:block">
          <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#D9457F" stroke="#2A1D1A" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <svg width="22" height="22" viewBox="0 0 24 24" className="absolute right-[9%] top-[20%] hidden sm:block">
          <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#EBD42C" stroke="#2A1D1A" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <svg width="14" height="14" viewBox="0 0 24 24" className="absolute right-[19%] top-[72%] hidden md:block">
          <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#F2E5C6" stroke="#2A1D1A" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <svg width="12" height="12" viewBox="0 0 24 24" className="absolute right-[5%] top-[58%] hidden lg:block">
          <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#D9457F" stroke="#2A1D1A" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>

        <svg width="38" height="38" viewBox="0 0 100 100" className="absolute bottom-[16%] left-[4%] hidden md:block" style={{ transform: 'rotate(-12deg)' }}>
          <Flower />
        </svg>
        <svg width="32" height="32" viewBox="0 0 100 100" className="absolute right-[6%] top-[44%] hidden md:block" style={{ transform: 'rotate(14deg)' }}>
          <Flower />
        </svg>
        <svg width="24" height="24" viewBox="0 0 100 100" className="absolute left-[22%] top-[8%] hidden lg:block" style={{ transform: 'rotate(20deg)' }}>
          <Flower />
        </svg>

        <svg width="46" height="14" viewBox="0 0 64 20" className="absolute left-[10%] top-[44%] hidden lg:block">
          <Dots />
        </svg>
        <svg width="46" height="14" viewBox="0 0 64 20" className="absolute bottom-[14%] right-[14%] hidden lg:block">
          <Dots />
        </svg>

        <svg width="16" height="16" viewBox="0 0 24 24" className="absolute bottom-[8%] left-[28%] hidden md:block">
          <path d="M12 3 V21 M3 12 H21" stroke="#F2E5C6" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        <svg width="13" height="13" viewBox="0 0 24 24" className="absolute right-[27%] top-[9%] hidden md:block">
          <path d="M12 3 V21 M3 12 H21" stroke="#2A1D1A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        <svg width="12" height="12" viewBox="0 0 24 24" className="absolute bottom-[30%] right-[3%] hidden lg:block">
          <path d="M12 3 V21 M3 12 H21" stroke="#F2E5C6" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="relative z-[1] mx-auto max-w-[760px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 border-2 border-[#2A1D1A] bg-[#D9457F] shadow-[3px_3px_0_#2A1D1A]"
          style={{ transform: 'rotate(4.5deg) translate(10px, 8px)' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 border-2 border-[#2A1D1A] bg-[#E8D9B3] shadow-[3px_3px_0_#2A1D1A]"
          style={{ transform: 'rotate(-3deg) translate(-8px, -4px)' }}
        >
          <div className="h-2 border-b-2 border-[#2A1D1A]" style={{ background: stripe }} />
        </div>

        <div
          className="relative border-2 border-[#2A1D1A] bg-[#F2E5C6] shadow-[4px_4px_0_#2A1D1A]"
          style={{ transform: 'rotate(0.7deg)' }}
        >
          <div aria-hidden="true" className="h-2 border-b-2 border-[#2A1D1A]" style={{ background: stripe }} />

          <div className="flex flex-col md:flex-row md:flex-wrap">
            <div className="box-border border-b-2 border-[#2A1D1A] px-4 py-5 sm:px-6 md:flex-[1_1_300px] md:border-b-0 md:border-r-2 md:px-7 md:py-6">
              <div className="font-hand text-[24px] font-medium leading-[1.25] sm:text-[26px]">
                hi,
                <br />
                {noOrphan(
                  "I'm available for work now and open to any role, backend preferred. Write to me, I usually reply within a day.",
                )}
              </div>
              <div
                className="font-hand mt-2.5 text-[28px] font-bold leading-none sm:text-[30px]"
                style={{ transform: 'rotate(-3deg)', transformOrigin: 'left center' }}
              >
                &mdash; thebdey
              </div>
            </div>

            <div className="relative box-border flex min-h-0 flex-col justify-end gap-1 px-4 py-5 sm:px-6 md:min-h-[164px] md:flex-[1_1_260px] md:px-7 md:py-6">
              <div
                aria-hidden="true"
                className="absolute right-4 top-4 hidden h-[56px] w-[48px] items-center justify-center border-[2px] border-dashed border-[#2A1D1A] bg-[#EBD42C] sm:flex md:right-7 md:top-0"
                style={{ transform: 'rotate(3deg)' }}
              >
                <svg width="30" height="30" viewBox="0 0 100 100" className="block">
                  <Flower />
                </svg>
              </div>

              <svg
                width="82"
                height="36"
                viewBox="0 0 120 52"
                aria-hidden="true"
                className="absolute right-[74px] top-3 hidden md:block"
              >
                <g fill="none" stroke="#2A1D1A" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M2 10 C16 2 24 18 40 10 S66 2 80 10 S104 16 118 8" />
                  <path d="M2 24 C16 16 24 32 40 24 S66 16 80 24 S104 30 118 22" />
                  <path d="M2 38 C16 30 24 46 40 38 S66 30 80 38 S104 44 118 36" />
                </g>
              </svg>

              <ContactLink label="󰇮" href="mailto:thebdeyr@gmail.com">
                thebdeyr@gmail.com
              </ContactLink>
              <ContactLink label="" href="https://t.me/thebdeyy" external>
                @thebdeyy
              </ContactLink>
              <ContactLink label="" href="https://github.com/thebdeyy" external>
                github.com/thebdeyy
              </ContactLink>
            </div>
          </div>

          <div aria-hidden="true" className="h-2 border-t-2 border-[#2A1D1A]" style={{ background: stripe }} />
        </div>
      </div>

      <div className="relative z-[1] mt-5 flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-3 px-0 pb-[max(1rem,env(safe-area-inset-bottom))] pt-0 text-[11px] font-bold sm:mt-6 sm:gap-x-6 sm:px-2 sm:pb-4 sm:text-[12px]">
        <span className="text-[13px] sm:text-[14px]">thebdey</span>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:flex-initial sm:gap-4">
          <span className="min-w-0 text-right leading-[1.35]">© 2026 · Phnom Penh · Built with React, Vite &amp; Tailwind CSS</span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[#2A1D1A] bg-[#EBD42C] text-[#2A1D1A] shadow-[2px_2px_0_#2A1D1A] transition-transform duration-200 hover:-translate-y-1 hover:rotate-[-4deg] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2E5C6] active:translate-y-0"
          >
            <ArrowUp size={20} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}

function ContactLink({
  label,
  href,
  external,
  children,
}: {
  label: string
  href: string
  external?: boolean
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="foot-link group flex min-h-[44px] items-center gap-3 border-b-2 border-[#2A1D1A] px-0 py-2 sm:gap-4"
    >
      <span
        aria-hidden="true"
        className="flex h-7 w-7 flex-none items-center justify-center text-[24px] leading-none sm:h-8 sm:w-8 sm:text-[26px]"
      >
        {label}
      </span>
      <span className="font-hand min-w-0 break-words text-[20px] font-bold leading-[1.1] sm:text-[22px]">{children}</span>
    </a>
  )
}

function Flower() {
  return (
    <>
      <g fill="#F2E5C6" stroke="#2A1D1A" strokeWidth="3.5" strokeLinejoin="round">
        <path d="M50 50 C 30 36, 32 10, 50 4 C 68 10, 70 36, 50 50 Z" />
        <path d="M50 50 C 30 36, 32 10, 50 4 C 68 10, 70 36, 50 50 Z" transform="rotate(120 50 50)" />
        <path d="M50 50 C 30 36, 32 10, 50 4 C 68 10, 70 36, 50 50 Z" transform="rotate(240 50 50)" />
      </g>
      <g fill="#D9457F" stroke="#2A1D1A" strokeWidth="3" strokeLinejoin="round">
        <path d="M50 50 C 40 44, 40 28, 50 22 C 60 28, 60 44, 50 50 Z" transform="rotate(60 50 50)" />
        <path d="M50 50 C 40 44, 40 28, 50 22 C 60 28, 60 44, 50 50 Z" transform="rotate(180 50 50)" />
        <path d="M50 50 C 40 44, 40 28, 50 22 C 60 28, 60 44, 50 50 Z" transform="rotate(300 50 50)" />
      </g>
      <circle cx="50" cy="50" r="5" fill="#2A1D1A" />
    </>
  )
}

function Dots() {
  return (
    <>
      <circle cx="9" cy="10" r="5" fill="#2A1D1A" />
      <circle cx="30" cy="8" r="3.5" fill="#F2E5C6" stroke="#2A1D1A" strokeWidth="1.5" />
      <circle cx="50" cy="11" r="4.5" fill="#D9457F" stroke="#2A1D1A" strokeWidth="1.5" />
    </>
  )
}
