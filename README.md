# Loesje website

This repository contains the Dutch-language frontend for [Loesje.nl](https://www.loesje.nl). Visitors can browse and search Loesje’s poster archive, view the daily poster, save favorites, read news, and find information about workshops and membership. The site can be installed as a progressive web app and publishes RSS feeds for news and posters.

The frontend uses Nuxt 4, Vue 3, and TypeScript. Nuxt server routes fetch content from the WordPress REST API. The project also includes a WooCommerce storefront with product pages, a cart, and checkout.

## Local development

With Node.js and pnpm installed, run:

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Set `NUXT_PUBLIC_API_URL` in your root `.env` file as shown below. WordPress and both WooCommerce APIs use this site URL with the paths defined in [`app/app.config.ts`](app/app.config.ts).

## Build and deploy

For a local production build, add the WordPress site URL to a root `.env` file. Include the trailing slash because the prerender hook appends the REST API path.

```dotenv
NUXT_PUBLIC_API_URL=https://shop.loesje.nl/
```

Run `pnpm build` to create the production build and `pnpm preview` to preview it locally. Prerendering needs access to WordPress. [`netlify.toml`](netlify.toml) defines the Netlify build and hosting settings.

## Project structure

| Path | Contents |
| --- | --- |
| `app/` | Vue pages, components, styles, and application settings |
| `server/` | API handlers for content, shop, and forms, plus RSS routes |
| `i18n/` | Dutch translations and localization settings |
| `public/` | Static assets, including app icons and screenshots |

Run `pnpm typecheck` to check TypeScript and `pnpm lint` to check and auto-fix JavaScript and stylesheet lint issues. Run `pnpm generate-pwa-assets` to regenerate the app icons and splash screens from `public/icons/logo.svg`.
