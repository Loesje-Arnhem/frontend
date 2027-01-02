# Loesje website

This repository contains the Dutch-language frontend for [Loesje.nl](https://www.loesje.nl). Visitors can browse and search Loesje’s poster archive, view the daily poster, save favorites, read news, and find information about workshops and membership. The site can be installed as a progressive web app and publishes RSS feeds for news and posters.

The frontend uses Nuxt 4, Vue 3, and TypeScript. Nuxt server routes fetch content from the WordPress REST API. The project also includes a WooCommerce storefront with product pages, a cart, and checkout.

## Local development

Install Node.js and pnpm. If you don't already have a `.env` file, copy [env.example](env.example) from the repository root.

```bash
cp -n env.example .env
```

Set `NUXT_PUBLIC_API_URL` in `.env` to your WordPress site root. Replace the example host with a reachable site, omit `wp-json` and include the trailing slash for prerendering. Fill in the credentials for the services you use.

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

Use `<script lang="ts" setup>` in Vue files and kebab-case in templates. See [AGENTS.md](AGENTS.md) for project conventions and checks.

## API configuration

[Nitro](server/utils/getUrl.ts) combines `NUXT_PUBLIC_API_URL` with these relative paths from [app.config.ts](app/app.config.ts).

| App config key | Path | Used for |
| --- | --- | --- |
| `wordpressApiUrl` | `/wp-json/wp/v2/` | Posters, pages and posts |
| `loesjeApiUrl` | `/wp-json/loesje/` | Menu and header |
| `woocommerceStoreApiUrl` | `/wp-json/wc/store/v1/` | Products, categories, cart and checkout |
| `woocommerceRestApiUrl` | `/wp-json/wc/v3/` | Countries, shipping zones and payment gateways |

For WooCommerce settings, set `NUXT_WOOCOMMERCE_CONSUMER_KEY` and `NUXT_WOOCOMMERCE_CONSUMER_SECRET` on the server for the selected site. Keep credentials out of public configuration and Git.

## WebMCP

In supported browsers, [useAgents](app/composables/useAgents.ts) exposes five read-only tools for public Loesje content. [app.vue](app/app.vue) registers them once so they stay available across page changes. Browsing works without WebMCP.

| Tool | Inputs | Result |
| --- | --- | --- |
| `get_posters` | Optional `search` and `page` | Posters matching the search, or the archive when no search is supplied |
| `get_poster` | `slug` from `get_posters` | Poster details and a PDF link when available |
| `get_daily_poster` | None | Today’s poster in the visitor’s local time, with `featuredImage: null` if unavailable |
| `get_posts` | Optional `page` | News summaries |
| `get_post` | `slug` from `get_posts` | Full news article |

Both lists start on page 1. When `hasNextPage` is true, increment `page` and keep any search text unchanged. Each item includes a public link to its Loesje page.

## Build and deploy

Set `NUXT_PUBLIC_API_URL` in both the build and runtime environments. The [prerender hook](nuxt.config.ts) appends `wp-json/wp/v2/` directly to the configured site URL.

Run `pnpm build` to create the production build and `pnpm preview` to preview it locally. Prerendering needs access to WordPress. [`netlify.toml`](netlify.toml) defines the Netlify build and hosting settings.

## Project structure

| Path | Contents |
| --- | --- |
| `app/` | Vue pages, components, styles, and application settings |
| `server/` | API handlers for content, shop, and forms, plus RSS routes |
| `i18n/` | Dutch translations and localization settings |
| `public/` | Static assets, including app icons and screenshots |

Run `pnpm typecheck` to check TypeScript and `pnpm lint` to check and auto-fix JavaScript and stylesheet lint issues. Run `pnpm generate-pwa-assets` to regenerate the app icons and splash screens from `public/icons/logo.svg`.
