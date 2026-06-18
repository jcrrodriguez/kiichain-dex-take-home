import { NavLink, Outlet } from 'react-router-dom'
import { ConnectButton } from '../features/wallet/ConnectButton'

export function AppShell() {
  return (
    <div className="min-h-screen">
      <a className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-lg bg-kii-400 px-4 py-2 font-semibold text-ink-950 focus:translate-y-0" href="#main-content">
        Skip to content
      </a>
      <header className="border-b border-ink-800/90 bg-ink-950/80">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-4 py-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
          <NavLink className="flex items-center gap-3" to="/">
            <span className="grid size-9 place-items-center rounded-lg bg-kii-400 font-mono text-sm font-black text-ink-950">
              K
            </span>
            <span>
              <span className="block text-sm font-bold tracking-wide">KiiChain</span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-muted">
                Rate desk
              </span>
            </span>
          </NavLink>
          <nav className="order-3 col-span-2 flex items-center justify-center gap-1 rounded-xl border border-ink-800 bg-ink-900 p-1 lg:order-none lg:col-span-1" aria-label="Primary navigation">
            <NavLink
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-medium ${isActive ? 'bg-ink-700 text-white' : 'text-muted hover:text-white'}`
              }
              to="/"
              end
            >
              Market
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-medium ${isActive ? 'bg-ink-700 text-white' : 'text-muted hover:text-white'}`
              }
              to="/watchlist"
            >
              Watchlist
            </NavLink>
          </nav>
          <div className="justify-self-end"><ConnectButton /></div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12" id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}
