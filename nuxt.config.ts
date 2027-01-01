import { createResolver } from 'nuxt/kit'
import { ofetch } from 'ofetch'

const { resolve } = createResolver(import.meta.url)

const appConfig = {
  baseUrl: 'https://www.loesje.nl',
  categories: ['politics'],
  themeColor: '#000000',
  backgroundColor: '#ffffff',
  title: 'Loesje',
  twitter: '@LoesjeNL',
  socialMedia: {
    twitterUrl: 'https://twitter.com/LoesjeNL',
    facebookUrl: 'https://www.facebook.com/loesjevdposters/',
    instagramUrl: 'https://instagram.com/loesjevdposters',
    pinterestUrl: 'https://www.pinterest.com/loesjenl/',
    linkedinUrl: 'https://www.linkedin.com/company/loesje/',
    youtubeUrl: 'https://www.youtube.com/user/LoesjeNederland',
    blueskyUrl: 'https://bsky.app/profile/loesjevdposters.bsky.social',
  },
}

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
    '@nuxtjs/stylelint-module',
    '@vite-pwa/nuxt',
    'nuxt-schema-org',
  ],
  components: {
    dirs: [
      '~/components/Animations',
      '~/components/AppStores',
      '~/components/BecomeMember',
      '~/components/Blocks',
      // '~/components/Carousel',
      '~/components/Footer',
      '~/components/ClubCollect',
      '~/components/Forms/Fields',
      '~/components/Forms/Forms',
      '~/components/Forms',
      '~/components/Layout',
      '~/components/LoadMore',
      '~/components/Menu/MainNavigation',
      '~/components/Menu',
      '~/components/Pages/RelatedPages',
      '~/components/Pages',
      '~/components/Posters/AutoComplete',
      '~/components/Posters/Details',
      '~/components/Posters/Filters',
      '~/components/Posters/PostersOverview',
      '~/components/Posters/RelatedPosters',
      '~/components/Posters/Shared',
      '~/components/Posters/Tags',
      '~/components/Posters',
      '~/components/Posts/LatestPosts',
      '~/components/Posts/Overview',
      '~/components/Posts/Shared',
      '~/components/Posts',
      '~/components/Shared',
      '~/components/Shop/Cart',
      '~/components/Shop/Checkout',
      '~/components/Shop/Layout',
      '~/components/Shop/Products/ProductDetails',
      '~/components/Shop/Products/RelatedProducts',
      '~/components/Shop/Products/Shared',
      '~/components/Shop/Products',
      '~/components/Shop',
      '~/components/Wrappers',
      '~/components',
    ],
  },

  devtools: {
    enabled: true,
  },

  app: {
    head: {
      meta: [
        {
          name: 'og:publisher',
          content: appConfig.socialMedia.facebookUrl,
        },
        {
          name: 'viewport',
          content: 'width=device-width,initial-scale=1,viewport-fit=cover',
        },

        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        {
          name: 'apple-mobile-web-app-status-bar-style',
          content: 'black',
        },
        { name: 'apple-mobile-web-app-title', content: appConfig.title },
        { name: 'theme-color', content: appConfig.themeColor },
        { property: 'og:site_name', content: appConfig.title },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: appConfig.twitter },
        { name: 'twitter:creator', content: appConfig.twitter },
      ],
      link: [
        {
          rel: 'apple-touch-icon',
          href: '/icons/apple-touch-icon-180x180.png',
        },
        {
          rel: 'icon',
          href: '/favicon.svg',
          type: 'image/svg+xml',
        },
        {
          type: 'application/atom+xml',
          rel: 'alternate',
          href: '/rss/posts',
          title: `${appConfig.title} - Nieuws`,
        },
        {
          type: 'application/atom+xml',
          rel: 'alternate',
          href: '/rss/posters',
          title: `${appConfig.title} - Posters`,
        },
        {
          type: 'application/opensearchdescription+xml',
          rel: 'search',
          href: '/opensearch.xml',
          title: appConfig.title,
        },
      ],
    },
  },

  css: ['~/assets/css/base.css'],
  vue: {
    compilerOptions: {
      isCustomElement: (tag: string) =>
        ['search', 'clubcollect-widget'].includes(tag),
    },
  },

  appConfig: {
    ...appConfig,
    facebook: appConfig.socialMedia.facebookUrl,
    rssHead: {
      site_url: appConfig.baseUrl,
      image_url: `${appConfig.baseUrl}/icons/logo.svg`,
    },
  },

  runtimeConfig: {
    postcode: {
      api: {
        secret: '',
        key: '',
      },
    },
    woocommerce: {
      consumerKey: '',
      consumerSecret: '',
    },
    newsletter: {
      api_key: '',
      list: {
        products: '',
        website: '',
      },
    },
    public: {
      apiUrl: '',
      includeShop: false,
    },
  },

  routeRules: {
    '/rss/posts': {
      headers: {
        'content-type': 'text/xml',
      },
    },
    '/rss/posters': {
      headers: {
        'content-type': 'text/xml',
      },
    },
    '/winkeltje/**': {
      appMiddleware: ['cart'],
    },
  },

  experimental: {
    webmcp: true,
    headNext: true,
    componentIslands: true,
    payloadExtraction: true,
    typedPages: true,
    sharedPrerenderData: true,
    appManifest: true,
    viewTransition: true,

  },
  compatibilityDate: '2025-08-03',

  nitro: {
    preset: 'netlify',
    prerender: {
      interval: 3000,
      concurrency: 5,
      routes: ['/rss/posts', '/rss/posters', '/posters', '/'],
    },
    devStorage: {
      cache: {
        driver: 'null',
        base: './.nuxt/cache',
      },
    },

    storage: {
      cache: {
        driver: 'netlify-blobs',
        name: 'cache',
      },
    },
  },
  vite: {
    optimizeDeps: {
      include: [
        '@vuelidate/core',
        '@vuelidate/validators',
        '@vue/devtools-core',
        '@vue/devtools-kit',
        '@unhead/schema-org/vue',
        'body-scroll-lock',
      ],
    },
  },

  typescript: {
    tsConfig: {
      compilerOptions: {
        isolatedModules: true,
        esModuleInterop: true,
        types: [
          '@types/body-scroll-lock',
          '@types/rss',
        ],
      },
    },
    strict: true,
  },
  postcss: {
    plugins: {
      'postcss-custom-media-generator': {
        '--dark-mode': '(prefers-color-scheme: dark)',
        '--viewport-xxs': '(width >= 375px)',
        '--viewport-xs': '(width >= 480px)',
        '--viewport-sm': '(width >= 640px)',
        '--viewport-md': '(width >= 768px)',
        '--viewport-lg': '(width >= 1024px)',
        '--viewport-xlg': '(width >= 1240px)',
        '--portrait': '(orientation: portrait)',
        '--landscape': '(orientation: landscape)',
        '--show-full-navigation': '(width >= 768px)',
        '--stand-alone': '(display-mode: standalone), (display-mode: window-controls-overlay)',
      },

      'postcss-mixins': {
        mixinsDir: './app/assets/css/mixins/',
      },

      'postcss-preset-env': {
        browsers: 'last 2 versions',
        stage: 4,

        features: {
          'nesting-rules': true,
          'custom-media-queries': true,
          'media-query-ranges': true,
        },
      },
      'autoprefixer': {},
      'cssnano': {},
    },
  },

  telemetry: false,
  hooks: {
    'pwa:beforeBuildServiceWorker'({ generateSW }) {
      // Nuxt PWA adds this glob for prerendered pages. Cache payloads only at runtime.
      if (generateSW.globPatterns) {
        generateSW.globPatterns = generateSW.globPatterns.filter(pattern => pattern !== '**/_payload.json')
      }
    },
    async 'prerender:routes'(ctx: { routes: Set<string> }) {
      const PAGESIZE = 20
      // const PAGESIZE = 99
      const FETCH_TIMEOUT = 0

      if (process.env.NUXT_SSR !== 'true') {
        return
      }

      const pauseFetching = () => {
        return new Promise((resolve) => {
          setTimeout(resolve, FETCH_TIMEOUT)
        })
      }
      const fetchPagesByType = async (type: string) => {
        let hasNextPage = true
        let page = 1
        const baseUrl = process.env.NUXT_PUBLIC_API_URL as string

        while (hasNextPage) {
          const apiUrl = `${baseUrl}wp-json/wp/v2/${type}/?_fields[]=link&per_page=${PAGESIZE}&page=${[
            page,
          ]}&status=publish`
          const response = await ofetch
            .raw(apiUrl)
            .catch(error => error.data)
          const totalPages = Number(response.headers.get('X-WP-TotalPages'))

          let suffix = '/'
          if (type === 'posts') {
            suffix = `/over-loesje/nieuws/`
          }

          response._data.forEach((r: { link: string }) => {
            const url = r.link.replace(baseUrl, suffix)
            ctx.routes.add(url)
          })

          if (page >= totalPages) {
            hasNextPage = false
          }
          else if (page > 2 && type === 'posters') {
            hasNextPage = false
          }
          else if (page > 2 && type === 'posts') {
            hasNextPage = false
          }

          page = page + 1
          pauseFetching()
        }
      }
      await fetchPagesByType('posts')
      await fetchPagesByType('pages')
      await fetchPagesByType('posters')
    },
  },
  eslint: {
    config: {
      stylistic: true,
    },
  },
  fonts: {
    families: [
      {
        name: 'franklin-gothic',
        provider: 'local',
        global: true,
      },
      {
        name: 'Ubuntu',
        provider: 'google',
        global: true,
        weights: [400],
        subsets: [
          'latin-ext',
          'latin',
        ],
      },
    ],
  },

  i18n: {
    customRoutes: 'meta',
    defaultLocale: 'nl',
    baseUrl: `${appConfig.baseUrl}/`,
    locales: [
      {
        language: 'nl-NL',
        code: 'nl',
        file: 'nl.json',
      },
    ],
    experimental: {
      strictSeo: true,
    },
  },
  icon: {
    componentName: 'NuxtIcon',
    mode: 'svg',
    customCollections: [
      {
        prefix: 'loesje',
        dir: resolve('./app/assets/icons'),
      },
    ],
  },

  image: {
    domains: ['shop.loesje.nl', 'i3.ytimg.com'],
  },
  pwa: {
    // devOptions: {
    //   enabled: true,
    // },

    base: '/',
    client: {},
    strategies: 'generateSW',
    registerWebManifestInRouteRules: true,
    registerType: 'autoUpdate',
    generateSW: {
      cleanupOutdatedCaches: true,
      navigateFallback: null,
      globPatterns: ['**/*.{js,css,woff2}', 'index.html'],
      runtimeCaching: [
        {
          urlPattern: ({ request }) => request.destination === 'image',
          handler: 'CacheFirst',
          options: {
            cacheName: 'images',
            expiration: {
              maxEntries: 50,
              purgeOnQuotaError: true,
              maxAgeSeconds: 60 * 60 * 24 * 7,
            },
          },
        },
        {
          urlPattern: ({ request }) => request.destination === 'document',
          handler: 'StaleWhileRevalidate',
          options: {
            cacheName: 'document',
            expiration: {
              maxEntries: 50,
              purgeOnQuotaError: true,
              maxAgeSeconds: 60 * 60 * 24,
            },
          },
        },
        {
          urlPattern: ({ url }) => url.href.includes('loesje.nl/api/'),
          handler: 'NetworkFirst',
          options: {
            cacheName: 'api',
            expiration: {
              maxEntries: 50,
              purgeOnQuotaError: true,
              maxAgeSeconds: 60 * 60 * 24 * 7,
            },
          },
        },
        {
          urlPattern: ({ url }) => url.href.includes('_payload.json'),
          handler: 'CacheFirst',
          options: {
            cacheName: 'json',
            expiration: {
              maxEntries: 50,
              purgeOnQuotaError: true,
              maxAgeSeconds: 60 * 60 * 24 * 7,
            },
          },
        },
        {
          urlPattern: ({ url }) => url.href.endsWith('messages.json'),
          handler: 'CacheFirst',
          options: {
            cacheName: 'i18n',
            expiration: {
              maxEntries: 50,
              purgeOnQuotaError: true,
              maxAgeSeconds: 60 * 60 * 24 * 7,
            },
          },
        },
      ],
    },
    manifest: {
      id: 'loesje',
      background_color: appConfig.backgroundColor,
      theme_color: appConfig.themeColor,
      categories: appConfig.categories,
      lang: 'nl',
      name: appConfig.title,
      orientation: 'portrait-primary',
      description:
        'Loesje\'s posters vind je overal. Met haar positief-kritische teksten wil ze de wereld beter en mooier maken. Dat moet je niet overlaten aan bazen, politici of ouders. Door haar posters op straat en online te verspreiden, geeft Loesje de wereld een zetje in de goede richting.',
      short_name: appConfig.title,
      edge_side_panel: {},
      dir: 'ltr',
      // display_override: ['window-controls-overlay'],
      start_url: '/',
      icons: [
        {
          src: '/icons/pwa-64x64.png',
          sizes: '64x64',
          type: 'image/png',
        },
        {
          src: '/icons/pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: '/icons/pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png',
        },
        {
          src: '/icons/maskable-icon-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
      shortcuts: [
        {
          name: 'Favorieten',
          short_name: 'Favorieten',
          url: `./posters/favorieten?standalone=true`,
          icons: [{ src: '/icon.png', sizes: '512x512' }],
        },
      ],
      prefer_related_applications: false,
      related_applications: [
        {
          platform: 'itunes',
          url: 'https://apps.apple.com/nl/app/loesje-posters/id910472463?l=nl&amp;ls=1',
          id: 'loesje-posters',
        },
      ],
      screenshots: [
        {
          src: '/screenshots/screenshot-1-wide.png',
          sizes: '1080x810',
          type: 'image/png',
          form_factor: 'wide',
          label:
            'Met deze app kan je lekker door al haar posters heen kuieren. Gewoon doelloos rondneuzen of heel gericht zoeken.',
        },
        {
          src: '/screenshots/screenshot-2-wide.png',
          sizes: '1080x810',
          type: 'image/png',
          form_factor: 'wide',
          label: 'Alle uitspraken van Loesje zijn hier te vinden.',
        },
        {
          src: '/screenshots/screenshot-1-narrow.png',
          sizes: '860x1864',
          type: 'image/png',
          form_factor: 'narrow',
          label:
            'Met deze app kan je lekker door al haar posters heen kuieren. Gewoon doelloos rondneuzen of heel gericht zoeken.',
        },
        {
          src: '/screenshots/screenshot-1-narrow.png',
          sizes: '860x1864',
          type: 'image/png',
          form_factor: 'narrow',
          label: 'Alle uitspraken van Loesje zijn hier te vinden.',
        },
      ],

      protocol_handlers: [
        {
          protocol: 'web+loesje',
          url: '/posters/%s',
        },
      ],
    },
  },

  sitemap: {
    sitemaps: {
      posts: {
        sources: ['/api/sitemap/posts'],
      },
      posters: {
        sources: ['/api/sitemap/posters'],
      },
      pages: {
        sources: ['/api/sitemap/pages'],
      },
      // products: {
      //   sources: ['/api/sitemap/product'],
      // },
      // 'product-categories': {
      //   sources: ['/api/sitemap/product_cat'],
      // },
    },
  },
  stylelint: {
    lintOnStart: false,
  },
})
