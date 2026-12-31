# Prerendering, caching and deployment

For a missing or stale poster, compare the live API response, rendered HTML and browser result for the same slug.

## Build and discovery

- Set `NUXT_PUBLIC_API_URL` to the WordPress site base URL with a trailing slash. The `prerender:routes` hook in [nuxt.config.ts](../nuxt.config.ts) appends `wp-json/wp/v2/`. Runtime requests combine the same site URL with the API paths in [app.config.ts](../app/app.config.ts).
- Check both the explicit Nitro routes and the hook. The hook requests up to three pages of 20 posters. Test an older poster outside that set as well as a recent one.
- Verify `/rss/posters` and [the poster sitemap endpoint](../server/api/sitemap/posters.get.ts) after URL changes. The sitemap combines a WordPress query with [stored poster entries](../server/data/postersSitemap.ts). Check both sources for missing or duplicate URLs.

## News RSS

Check [the news feed](../server/routes/rss/posts.ts) against the [internal posts API](api.md). Verify that `/rss/posts` contains full post content, Dutch detail links and available medium-large image enclosures. Posts without a featured image are skipped. Check an empty feed as well.

## Cache and hosting

- Inspect Nitro storage in the Nuxt config and the [startup plugin](../server/plugins/cache.ts), which clears the cache store. Check behavior before and after a restart.
- Review Workbox runtime rules for documents, images, API calls and JSON. The API rule matches `loesje.nl/api/` and uses `NetworkFirst`. Check the deployed hostname with and without a controlling service worker. Keep private cart and checkout data out of shared caches.
- [Netlify](../netlify.toml) runs `pnpm run build` and publishes `dist`. Check headers alongside Nuxt route rules. For blocked assets, reproduce the request and verify the relevant Content Security Policy directive before allowing a new origin. On a deploy preview, open a poster directly, reload it and navigate from the archive.

## RSS regression check

After `pnpm build`, run `xmllint --noout dist/rss/posts dist/rss/posters`. A missing file or malformed XML must fail the check even if the build succeeded. Inspect both channels and verify the following values. Zero items is valid.

| File | Channel title | Self URL | Item URL prefix |
| --- | --- | --- | --- |
| `dist/rss/posts` | Loesje - Nieuws | `https://www.loesje.nl/rss/posts` | `https://www.loesje.nl/over-loesje/nieuws/` |
| `dist/rss/posters` | Loesje - Posters | `https://www.loesje.nl/rss/posters` | `https://www.loesje.nl/posters/` |

With WordPress reachable and the site root ending in a slash, the old build wrote news XML to `dist/rss`. Creating that directory for `/rss/posters` then failed with `EEXIST` even though the build succeeded. News and posters now use separate files under `dist/rss/`. Subscribers to `/rss` must switch to `/rss/posts`. There is no redirect.
