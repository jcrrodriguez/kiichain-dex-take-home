import { describe, expect, it } from 'vitest'
import { router } from './router'

describe('router', () => {
  it('lazy-loads non-market product routes and the internal styleguide', () => {
    const childRoutes = router.routes[0].children ?? []
    const deferredPaths = ['/token/:id', '/watchlist', '/styleguide']

    for (const path of deferredPaths) {
      const route = childRoutes.find((candidate) => candidate.path === path)
      expect(route?.lazy).toEqual(expect.any(Function))
      expect(route && 'element' in route ? route.element : undefined).toBeUndefined()
    }
  })
})
