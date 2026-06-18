import { NavLink, Outlet } from 'react-router-dom'
import { ConnectButton } from '../features/wallet/ConnectButton'

export function AppShell() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-ink-800/90 bg-ink-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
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
          <nav className="flex items-center gap-1 rounded-xl border border-ink-800 bg-ink-900 p-1" aria-label="Primary navigation">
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
          <ConnectButton />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-12">
        <Outlet />
      </main>
    </div>
  )
}
