import { createBrowserRouter } from 'react-router-dom'
import { MarketPage } from '../pages/MarketPage'
import { AppShell } from './AppShell'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <MarketPage /> },
      {
        path: '/token/:id',
        lazy: async () => {
          const { TokenDetailPage } = await import('../pages/TokenDetailPage')
          return { Component: TokenDetailPage }
        },
      },
      {
        path: '/watchlist',
        lazy: async () => {
          const { WatchlistPage } = await import('../pages/WatchlistPage')
          return { Component: WatchlistPage }
        },
      },
      {
        path: '/styleguide',
        lazy: async () => {
          const { StyleguidePage } = await import('../pages/StyleguidePage')
          return { Component: StyleguidePage }
        },
      },
    ],
  },
])
