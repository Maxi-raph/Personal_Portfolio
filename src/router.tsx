import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { makeQueryClient } from './lib/query-client'
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  // 1. Create the Query Client
  const queryClient = makeQueryClient()

  // 2. Pass it into the router context along with your existing config
  const router = createTanStackRouter({
    routeTree,
    context: { queryClient }, 
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
  })

  // 3. Setup the SSR integration
  setupRouterSsrQueryIntegration({ router, queryClient })

  return router
}


declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}