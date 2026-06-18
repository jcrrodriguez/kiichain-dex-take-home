import { NavLink, Outlet } from 'react-router-dom'
import { ConnectButton } from '../features/wallet/ConnectButton'

export function AppShell() {
  return (
    <>
      <header>
        <nav aria-label="Primary navigation">
          <NavLink to="/">Market</NavLink>{' '}
          <NavLink to="/watchlist">Watchlist</NavLink>
        </nav>
        <ConnectButton />
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
