import { NavLink, Outlet } from 'react-router-dom'

export function AppShell() {
  return (
    <>
      <header>
        <nav aria-label="Primary navigation">
          <NavLink to="/">Market</NavLink>{' '}
          <NavLink to="/watchlist">Watchlist</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}

