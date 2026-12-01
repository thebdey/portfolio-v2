import type { MouseEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BrandFlower } from './BrandFlower'

/** Persistent header with branding, center nav links, and standalone Contact CTA button. */
export function Header() {
  const location = useLocation()

  const handleContactClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname !== '/') return

    event.preventDefault()
    const target = document.getElementById('contact')
    if (!target) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    target.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const handleSamePageTop = (path: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname !== path) return

    event.preventDefault()
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <header className="relative z-10 px-5 py-4 sm:px-10 sm:py-[18px]">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
        <Link
          to="/"
          onClick={handleSamePageTop('/')}
          className="flex items-center gap-[9px] text-[17px] font-bold tracking-[0.02em] text-[#2A1D1A]"
        >
          <BrandFlower size={26} />
          <span>thebdey</span>
        </Link>

        <nav
          aria-label="Primary"
          className="order-3 flex w-full items-center justify-center gap-5 text-[14px] sm:order-none sm:w-auto sm:gap-6"
        >
          <NavLink
            to="/"
            end
            onClick={handleSamePageTop('/')}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link-active' : 'font-medium'}`
            }
          >
            Home
          </NavLink>

          {/* Placeholder nav item: About page is intentionally not implemented yet. */}
          <span
            aria-disabled="true"
            title="About page coming soon"
            className="nav-link nav-link-disabled select-none font-medium"
          >
            <NavLink
              to="/"
              end
              onClick={handleSamePageTop('/')}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : 'font-medium'}`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={handleSamePageTop('/about')}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : 'font-medium'}`
              }
            >
              About
            </NavLink>

            <NavLink
              to="/projects"
              onClick={handleSamePageTop('/projects')}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : 'font-medium'}`
              }
            >
              Projects
            </NavLink>
          </nav>

          <div className="order-2 flex shrink-0 items-center gap-2 sm:order-none sm:justify-self-end">
            <button
              ref={resumeButtonRef}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={isResumeOpen}
              onClick={() => setIsResumeOpen(true)}
              className="btn-press inline-flex shrink-0 items-center justify-center whitespace-nowrap border-2 border-[#2A1D1A] bg-[#F2E5C6] px-[12px] py-[7px] text-[14px] font-bold leading-none text-[#2A1D1A] shadow-[3px_3px_0_#2A1D1A]"
            >
              Resume
            </button>

            <Link
              to="/#contact"
              onClick={handleContactClick}
              className="btn-solid btn-press order-2 sm:order-none sm:justify-self-end"
            >
              Contact
            </Link>
          </div>
        </div>
      </header>

      <ResumeModal
        open={isResumeOpen}
        onClose={closeResume}
        returnFocusRef={resumeButtonRef}
      />
    </>
  )
}
