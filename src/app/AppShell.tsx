import { motion, useReducedMotion } from 'framer-motion'
import { SNAP_SPRING } from '../lib/motion'
import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, ScrollRestoration } from 'react-router-dom'
import { useAccount } from 'wagmi'
import { ConnectButton } from '../features/wallet/ConnectButton'

const NAV_ITEMS = [
  { to: '/', end: true, label: 'Market' },
  { to: '/watchlist', end: false, label: 'Watchlist' },
]

export function AppShell() {
  const account = useAccount()
  const reduceMotion = useReducedMotion()
  const [navVisible, setNavVisible] = useState(true)
  const [navDocked, setNavDocked] = useState(false)
  const lastScrollY = useRef(0)
  const disconnected = !account.isConnected

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY <= 16) {
        setNavDocked(false)
        setNavVisible(true)
      } else if (Math.abs(currentScrollY - lastScrollY.current) > 8) {
        setNavDocked(true)
        setNavVisible(currentScrollY < lastScrollY.current)
      }
      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      <a className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-kii-400 px-4 py-2 font-semibold text-ink-950 focus:translate-y-0" href="#main-content">
        Skip to content
      </a>
      <header className={`border-b border-ink-800/90 bg-ink-950/95 backdrop-blur ${
        disconnected ? 'fixed inset-x-0 top-0 z-[60] lg:static' : ''
      }`}>
        <div className={`mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:py-4 ${
          disconnected ? 'py-4' : 'pb-20 pt-4'
        }`}>
          <NavLink className="flex items-center gap-3" to="/">
            <span className="grid size-9 place-items-center rounded-xl bg-kii-400 font-mono text-sm font-black text-ink-950">
              M
            </span>
            <span>
              <span className="block text-sm font-bold">Market</span>
              <span className="block text-label text-muted">Rate desk</span>
            </span>
          </NavLink>
          <div className={`fixed left-1/2 z-50 w-fit -translate-x-1/2 justify-self-center transition-transform duration-300 ease-out-strong lg:static lg:col-start-2 lg:row-start-1 lg:z-auto lg:translate-x-0 lg:translate-y-0 ${
            disconnected ? 'top-[5.5rem]' : 'top-[4.5rem]'
          } ${navDocked && !disconnected ? 'translate-y-4' : ''}`}>
            <nav
              aria-label="Primary navigation"
              className={`flex w-fit items-center justify-center gap-1 rounded-full border border-ink-800 bg-ink-900/95 p-1 shadow-panel backdrop-blur transition-transform duration-300 ease-out-strong lg:translate-y-0 ${
                navVisible
                  ? 'translate-y-0'
                  : disconnected
                    ? '-translate-y-[calc(100%+6.5rem)]'
                    : '-translate-y-[calc(100%+2rem)]'
              }`}
              data-scroll-state={navVisible ? 'visible' : 'hidden'}
            >
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.to} className="relative rounded-full px-4 py-2 text-sm font-medium" end={item.end} to={item.to}>
                  {({ isActive }) => (
                    <>
                      {isActive ? (
                        <motion.span
                          className="absolute inset-0 rounded-full bg-kii-400"
                          layoutId="primary-nav-pill"
                          transition={reduceMotion ? { duration: 0 } : SNAP_SPRING}
                        />
                      ) : null}
                      <span className={`relative z-10 transition-colors duration-150 ${isActive ? 'text-ink-950' : 'text-muted hover:text-white'}`}>
                        {item.label}
                      </span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="justify-self-end"><ConnectButton /></div>
        </div>
      </header>
      <main
        className={`mx-auto max-w-6xl px-4 sm:px-6 ${
          disconnected
            ? 'pb-8 pt-[10.5rem] sm:pb-12 sm:pt-[11.5rem] lg:py-12'
            : 'py-8 sm:py-12'
        }`}
        id="main-content"
        tabIndex={-1}
      >
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  )
}
