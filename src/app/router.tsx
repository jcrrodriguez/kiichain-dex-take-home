import { createBrowserRouter } from 'react-router-dom'
import { MarketPage } from '../pages/MarketPage'
import { TokenDetailPage } from '../pages/TokenDetailPage'
import { WatchlistPage } from '../pages/WatchlistPage'
import { AppShell } from './AppShell'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <MarketPage /> },
      { path: '/token/:id', element: <TokenDetailPage /> },
      { path: '/watchlist', element: <WatchlistPage /> },
    ],
  },
])

