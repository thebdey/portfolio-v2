import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'
import { VerticalSectionNav } from './VerticalSectionNav'

/** Shared outer paper canvas, dark-brown border frame, navigation header, and footer. */
export function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1))
        if (target) {
          const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
          ).matches
          target.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start',
          })
          return
        }
      }

      window.scrollTo({ top: 0, behavior: 'auto' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  return (
    <div className="paper-canvas flex min-h-screen flex-col overflow-x-clip text-[#2A1D1A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-[#2A1D1A] focus:bg-[#F2E5C6] focus:px-4 focus:py-2 focus:text-[14px] focus:font-bold"
      >
        Skip to content
      </a>

      <div className="relative flex flex-1 flex-col">
        <Header />
        <VerticalSectionNav />
        <main
          id="main-content"
          className="relative z-10 flex flex-1 flex-col pt-4 sm:pt-6"
        >
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}
