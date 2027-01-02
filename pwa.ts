import { appendFile, readFile } from 'node:fs/promises'
import type { ModuleOptions } from '@vite-pwa/nuxt'

const prefix = 'loesje-runtime-'
const generation = process.env.DEPLOY_ID ? `${prefix}${process.env.DEPLOY_ID}-` : prefix
const precacheFallback = { fallbackURL: '/offline/' }

// generateSW serializes these callbacks into the worker. Keep them self-contained.
const cacheOptions = (name: string) => ({
  cacheName: generation + name,
  fetchOptions: { cache: 'no-store' as const },
  expiration: { maxEntries: 100, purgeOnQuotaError: true },
  plugins: [{
    cacheWillUpdate: async ({ response, request }: { response: Response, request: Request }) => {
      if (request.mode === 'navigate' && !response.headers.get('content-type')?.startsWith('text/html')) {
        return null
      }
      if (response.status !== 200 || response.redirected
        || /private|no-store/i.test(response.headers.get('cache-control') ?? '')
        || /cookie|authorization/i.test(response.headers.get('vary') ?? '')) {
        return null
      }
      return response
    },
  }],
})

export const worker: ModuleOptions['generateSW'] = {
  cleanupOutdatedCaches: true,
  parallel: { enabled: true, concurrency: 5 },
  navigateFallback: null,
  globPatterns: [
    '**/*.{js,css,svg,png,woff2}', 'index.html', '_payload.json',
    'offline/index.html', '_i18n/*/nl/messages.json',
  ],
  globIgnores: ['images/**', 'screenshots/**', '_ipx/**', 'sw.js'],
  // Nuxt appends the build ID to payload URLs and timestamps to metadata.
  urlManipulation: ({ url }) => {
    if (url.pathname !== '/_payload.json' && url.pathname !== '/_nuxt/builds/latest.json') return []
    const canonical = new URL(url)
    canonical.search = ''
    return [canonical]
  },
  runtimeCaching: [
    {
      urlPattern: ({ sameOrigin, url, request }) => sameOrigin
        && /^\/api\/(posters|posts|pages|menu|layout)\//.test(url.pathname)
        && !request.headers.has('authorization'),
      handler: 'CacheFirst',
      options: cacheOptions('api'),
    },
    {
      urlPattern: ({ sameOrigin, url }) => sameOrigin && url.pathname.startsWith('/api/'),
      handler: 'NetworkOnly',
    },
    {
      urlPattern: ({ sameOrigin, url, request }) => sameOrigin && request.mode === 'navigate'
        && (request.headers.has('authorization') || /^\/winkeltje\/(afrekenen|winkelwagen)(\/|$)/.test(url.pathname)),
      handler: 'NetworkOnly',
      options: { precacheFallback },
    },
    {
      urlPattern: ({ sameOrigin, url, request }) => sameOrigin && (
        request.headers.has('authorization')
        || /^\/winkeltje\/(afrekenen|winkelwagen)(\/|$)/.test(url.pathname)
      ),
      handler: 'NetworkOnly',
    },
    {
      urlPattern: ({ sameOrigin, request }) => sameOrigin && request.mode === 'navigate',
      handler: 'CacheFirst',
      options: { ...cacheOptions('html'), precacheFallback },
    },
    {
      urlPattern: ({ sameOrigin, url }) => sameOrigin && url.pathname.endsWith('/_payload.json')
        && url.pathname !== '/_payload.json',
      handler: 'CacheFirst',
      options: cacheOptions('payloads'),
    },
    {
      urlPattern: ({ sameOrigin, url, request }) => {
        if (!sameOrigin || request.destination !== 'image') return false
        const src = url.pathname === '/.netlify/images' ? url.searchParams.get('url') : url.pathname.replace(/^\/_ipx\/[^/]+\//, '/')
        return !!src && /^\/?images\//.test(src)
      },
      handler: 'CacheFirst',
      options: cacheOptions('local-images'),
    },
    {
      urlPattern: ({ sameOrigin, url, request }) => {
        if (request.destination !== 'image') return false
        if (!sameOrigin) return url.origin === 'https://shop.loesje.nl'
        const src = url.pathname === '/.netlify/images' ? url.searchParams.get('url') : url.pathname.replace(/^\/_ipx\/[^/]+\//, '')
        return !!src && /^https:\/\/shop\.loesje\.nl\//.test(src)
      },
      handler: 'CacheFirst',
      options: cacheOptions('shop-images'),
    },
  ],
}

// generateSW cleans the precache but leaves runtime caches behind.
export const addCacheCleanup = async (path: string) => {
  const cleanup = await readFile(new URL('./scripts/pwa-cleanup.js', import.meta.url), 'utf8')
  const current = worker.runtimeCaching?.map(route => route.options?.cacheName).filter(Boolean)
  await appendFile(path, `
const runtimePrefix = '${prefix}'
const currentCaches = ${JSON.stringify(current)}
${cleanup}
`)
}
