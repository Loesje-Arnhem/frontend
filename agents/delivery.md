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
- [Netlify](../netlify.toml) runs `pnpm run build` and publishes `dist`. Check headers alongside Nuxt route rules. For blocked assets, reproduce the request and verify the relevant Content Security Policy directive before allowing a new origin. On a deploy preview, open a poster directly, reload it and navigate from the archive.

### PWA cache policy

- Check the generated `dist/sw.js` against [pwa.ts](../pwa.ts) and the [Nuxt build hooks](../nuxt.config.ts). Record the production precache byte count. Precache local JS, CSS, SVG, PNG, WOFF2, icons, `/`, `/_payload.json`, `/offline/`, hashed Dutch `messages.json`, and Nuxt builds/latest and builds/meta JSON. Exclude the worker, screenshots, local artwork under `/images/`, transformed images and non-root page payloads. Avoid broad JSON globs.
- Four independent CacheFirst caches hold public HTML, non-root payloads, images and public API results. All eligible image requests share the same 100 slots, including external editorial images and transformed thumbnails. Each allows 100 entries with least recently used eviction, quota cleanup and no age limit. An image can be evicted while its page remains cached. Match browser image requests regardless of provider. Keep installation screenshots at direct /screenshots/ URLs so the exclusion applies. Fetch external images without credentials. Only images may cache opaque cross-origin responses. Their HTTP status and cache headers are hidden, so an error may persist until eviction or a deploy.
- Allow only same-origin public GETs under `/api/posters/`, `/api/posts/`, `/api/pages/`, `/api/menu/` and `/api/layout/`. Keep query strings distinct. Other API requests go to the network. Keep private data, cart, checkout, transactions, errors and installation screenshots out of Cache Storage.
- Netlify's `DEPLOY_ID` versions runtime caches and changes the generated worker on each build. Local builds without it use unversioned names. With `prompt` registration the update waits silently until all old controlled windows close. Activation clears stale Loesje caches including legacy names. Preserve favorites, preferences and unrelated storage.
- Check the deployed `/sw.js` and `/_nuxt/builds/latest.json` responses for `Cache-Control: no-cache` and an ETag. Keep year-long immutable caching limited to fingerprinted assets. Check both generated `dist/_headers` and Netlify rules.

### Production verification

1. In a clean browser profile, open a poster directly. After installation, go offline and open `/` without a prior homepage visit. Check Dutch translations, then visit a public page online under worker control and reload offline.
2. Open an uncached document offline. Check keyboard focus and **Opnieuw proberen** before and after reconnecting, preserving the original query. Verify a real online 404. The fallback covers document requests only.
3. Inspect cache hits, distinct API queries, excluded responses and image variants. Mix local and shop URLs when testing image eviction. For each cache fill 100 entries, access the first again and add a 101st. After cleanup only the second should be evicted. Ensure the repeat request reaches the worker.
4. Keep two controlled windows open across a deploy on the same origin. Check lazy chunks and confirm activation waits until both close. Reopen and verify fresh HTML, payloads, API data, translations and build metadata. Check legacy cleanup and preserved storage. Repeat with unchanged source and a new deploy ID. A failed install must leave the previous version usable offline.

## RSS regression check

After `pnpm build`, run `xmllint --noout dist/rss/posts dist/rss/posters`. A missing file or malformed XML must fail the check even if the build succeeded. Inspect both channels and verify the following values. Zero items is valid.

| File | Channel title | Self URL | Item URL prefix |
| --- | --- | --- | --- |
| `dist/rss/posts` | Loesje - Nieuws | `https://www.loesje.nl/rss/posts` | `https://www.loesje.nl/over-loesje/nieuws/` |
| `dist/rss/posters` | Loesje - Posters | `https://www.loesje.nl/rss/posters` | `https://www.loesje.nl/posters/` |

With WordPress reachable and the site root ending in a slash, the old build wrote news XML to `dist/rss`. Creating that directory for `/rss/posters` then failed with `EEXIST` even though the build succeeded. News and posters now use separate files under `dist/rss/`. Subscribers to `/rss` must switch to `/rss/posts`. There is no redirect.
