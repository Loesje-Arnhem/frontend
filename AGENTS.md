# Loesje frontend

Posters are the core of this Dutch-language Nuxt application. People browse and search the archive, open individual posters, save favorites and download PDFs. A change to the poster list can also affect favorites and related posters.

## Task guides

Read the relevant guides before editing. Follow more than one when a change crosses layers.

- [Pages and components](agents/app.md) covers Dutch routes, filters, favorites and page errors.
- [Nitro and WordPress](agents/api.md) covers WordPress, Loesje and WooCommerce URL construction, endpoint patterns, ACF normalization and poster behavior.
- [Prerendering, caching and deployment](agents/delivery.md) covers route discovery, RSS, sitemaps, browser caching and Netlify.

## Working efficiently

- Default to direct execution. Keep file reads and command output focused on the task.
- Run targeted checks while editing. Run expensive integration checks once per completed change unless an earlier check would resolve uncertainty.
- Keep progress updates and final reports concise. State which checks ran and what remains unverified.

## Implementation

- Keep frontend changes in this repository. Coordinate changes to the WordPress REST API, ACF fields or WooCommerce with the backend maintainers.
- Put routes in `app/pages/`, UI in `app/components/` and reusable client logic in `app/composables/`. Keep WordPress field mapping in Nitro under `server/`.
- Use `<script lang="ts" setup>` in Vue files and kebab-case in templates. Reuse existing wrappers, CSS custom properties and media queries.
- Use `useFetch` for API requests in Vue pages and components. Avoid wrapping a single `$fetch` call in `useAsyncData`. Follow the [data fetching guide](agents/app.md#data-fetching).
- Register [WebMCP tools](README.md#webmcp) once through [useAgents](app/composables/useAgents.ts) in [app.vue](app/app.vue). Keep tools read-only and limited to public content. Validate inputs with strict Zod schemas and forward the execution signal to `$fetch` when calling Nitro.
- Define shared public site settings once in the `appConfig` object in [nuxt.config.ts](nuxt.config.ts). Reference it directly in head metadata and the PWA manifest. Use `useAppConfig()` in Vue and Nitro, including the shared title, description and public `baseUrl` in both RSS feeds.
- Build WordPress, Loesje and WooCommerce requests in Nitro with [getUrl](server/utils/getUrl.ts). Keep the WordPress site URL in `NUXT_PUBLIC_API_URL` and the relative API paths in [app.config.ts](app/app.config.ts). See [API routing](agents/api.md#api-routing).
- Use Nuxt auto-imports where available. For explicit project imports, prefer `~/` for the app and `~~/` for the repository root.
- Export API return types shared by Vue and Nitro from top-level files in [shared/types](shared/types/). Use the auto-imported names in handlers and components. Keep WordPress schemas in `server/schemas/` and types used by only one side in `app/types/` or `server/types/`.
- Prefer arrow functions, inferred types and narrowing. Keep single-use helpers local. Move reusable server helpers to `server/utils/`.
- Write visitor-facing text in Dutch. Reuse flat camelCase keys in [the Dutch locale](i18n/locales/nl.json) with `$t()` or `useI18n()`. Include accessible labels and empty states. Keep editorial content in WordPress.
- Keep credentials server-side. Exclude local environment files and generated output from commits.

## Local checks

- Use pnpm and the checked-in lockfile. Start development with `pnpm dev`. Run `pnpm exec nuxt prepare` if generated types are stale.
- Run `pnpm typecheck`, `pnpm exec eslint <changed files>` and `pnpm exec stylelint <changed CSS or Vue files>` as applicable. The combined `pnpm lint` command applies fixes across the project.
- For changes to shared types or auto-imports, regenerate Nuxt types and run `pnpm exec vue-tsc -b --noEmit` to check all referenced projects. Compare diagnostics with the starting branch and report any new errors.
- Exercise the affected page or endpoint. For production integration checks, run `pnpm build` with WordPress reachable and the [build environment](agents/delivery.md) configured.
