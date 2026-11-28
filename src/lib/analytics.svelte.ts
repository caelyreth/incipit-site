/**
 * Vercel Analytics, wired by hand: the package's SvelteKit entry still
 * reads `$app/stores`, which Kit 3 removed, and throws on load. This does
 * what it did with `$app/state`: inject the script once, then send a page
 * view for each route the reader lands on. Call it while the root layout
 * initialises.
 */
import { browser, dev } from '$app/env'
import { page } from '$app/state'
import { inject, pageview } from '@vercel/analytics'

export function injectAnalytics() {
  if (!browser) return
  inject(
    {
      mode: dev ? 'development' : 'production',
      basePath: import.meta.env.VITE_VERCEL_OBSERVABILITY_BASEPATH as
        | string
        | undefined,
      disableAutoTrack: true,
      framework: 'sveltekit',
    },
    import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG as
      | string
      | undefined,
  )
  $effect(() => {
    const route = page.route.id
    if (route) pageview({ route, path: page.url.pathname })
  })
}
