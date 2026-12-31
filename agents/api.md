# Nitro and WordPress

## API routing

[getUrl](../server/utils/getUrl.ts) combines the WordPress site URL with a path from [app.config.ts](../app/app.config.ts). Keep leading and trailing slashes on each configured path. Pass `type` without a leading slash.

| Request | App config key | Example input to `getUrl` |
| --- | --- | --- |
| WordPress content | `wordpressApiUrl` | `{ type: 'posts', fields: ['title'] }` |
| Loesje menu and header | `loesjeApiUrl` | `{ api: 'loesje', type: 'v1/header' }` |
| WooCommerce products and categories | `woocommerceStoreApiUrl` | `{ type: 'products', fields: ['name'], isCommerce: true }` |
| WooCommerce cart and checkout | `woocommerceStoreApiUrl` | `{ api: 'woocommerceStore', type: 'cart' }` |
| WooCommerce settings | `woocommerceRestApiUrl` | `{ api: 'woocommerceRest', type: 'shipping/zones' }` |

- Keep cart tokens and nonces scoped to the current request with [storeHeaders](../server/utils/store.ts). Use [getStoreSettings](../server/utils/getStoreSettings.ts) for authenticated settings requests. Keep consumer credentials in private runtime config.
- Use [getWordPressUrl](../server/utils/getWordPressUrl.ts) when mapping menu and related page links. It reads `useRuntimeConfig().public.apiUrl`, strips trailing slashes and throws if the site URL is missing. Avoid hardcoded production fallbacks.
- When changing URL construction, check all four APIs against a different host, with and without a trailing slash. Check missing configuration, menu and related page links, and the [prerender and feed checks](delivery.md#build-and-discovery).

## New and migrated WordPress endpoints

Follow the [post detail](../server/api/posts/post.get.ts) and [posts overview](../server/api/posts/posts.get.ts) handlers. Migrate one resource at a time. Check callers before changing routes, query defaults, response fields or missing-record behavior.

1. Define a local Zod `querySchema` and call `await getValidatedQuery(event, querySchema.parse)` before fetching. Validate query strings before coercing numbers. Preserve valid caller values such as `exclude=0` and comma-separated IDs.
2. Pass validated values to [getUrl](../server/utils/getUrl.ts). Request the fields the schema needs and enable embedding when the endpoint uses media.
3. Treat WordPress data as unknown. Validate it with [parseData](../server/utils/parseData.ts) and a Zod schema in `server/schemas/`. Avoid response casts and `$fetch<ResponseType>`. For pagination, use `$fetch.raw` and validate both `_data` and `X-WP-TotalPages` as in [PostsSchema](../server/schemas/PostsSchema.ts) before computing `hasNextPage`.
4. Map validated fields to the public result on the server. Annotate the handler with the shared return type, such as `Promise<Post>` or `Promise<PostList>`. Reuse [Post, PostListItem and PostList](../shared/types/Post.ts) and [Image and related content types](../shared/types/Content.ts) where applicable. Use `z.input` for helpers that accept raw fields and `z.output` for helpers that require parsed values.
5. Check other consumers, including [RSS](../server/routes/rss/posts.ts), shared helpers and composables, before removing superseded response types. Search for direct calls as well as imports. A generated Nuxt declaration alone does not establish usage.

## Detail results and internal consumers

- For new detail endpoints, return `undefined` from the schema when WordPress returns an empty array. Check the result in the handler and throw a 404 before returning the shared type. Let malformed responses fail validation. Preserve older endpoint contracts until their callers are migrated.
- Reuse the internal Nitro API in server consumers such as [the news feed](../server/routes/rss/posts.ts). Keep WordPress fetching, schema validation and media mapping in the API. Use a validated query option for extra fields when only one consumer needs them.
- The news feed requests `/api/posts/posts?view=feed&pageSize=20` through the same handler as the overview. Keep full content and enclosure metadata out of the default summary response.

## WordPress field mapping

- Follow [ContentFields](../server/schemas/ContentFields.ts) for ACF collections. Skip empty relationship rows such as `{ product: false }` while retaining valid IDs. Convert `false` and omitted collections to `[]` during parsing. Validate each item and reject `true` or malformed entries. An empty product list should leave `relatedProducts` undefined so the view hides the section.
- Normalize nullable optional fields to `undefined` and model them as optional properties, such as `title?: string`. Preserve empty strings and existing public `null` values where callers rely on them.
- Posts can omit SEO and featured media. Check both top-level `wp:featuredmedia` and `_embedded['wp:featuredmedia']` before calling [getFeaturedImage](../server/utils/getFeaturedImage.ts).
- Test valid and invalid queries, empty results, malformed upstream data and pagination boundaries. Check representative WordPress records alongside fixtures for missing fields and ACF edge cases. Keep an empty detail result distinct from a validation failure.

## Pages

- [Page detail](../server/api/pages/page.get.ts) accepts exactly one of `id` or `slug`. WordPress returns an object for an ID and an array for a slug. Use [PageSchema](../server/schemas/PageSchema.ts) for both and return 404 on an empty slug result.
- Keep the page ID as the parent fallback for [related pages](../server/api/pages/related-pages.get.ts). Return local links and preserve optional ClubCollect data.

## Posters

The [shared types](../shared/types/Poster.ts) describe the public archive, detail, taxonomy and search results.

### Archive

1. [GET /api/posters/posters](../server/api/posters/posters.get.ts) validates the query locally. Defaults are page 1 and 20 items per page. Preserve comma-separated ID lists for subjects, sources and favorites.
2. [getUrl](../server/utils/getUrl.ts) maps `subjectIds` and `sourceIds` to `subjects` and `sources`. The handler converts date filters with [getDate](../server/utils/getDate.ts) before building `date_before` and `date_after`.
3. Keep access to the raw response headers. The handler compares the page with `X-WP-TotalPages` to produce `hasNextPage`. It validates the header and body through [parseData](../server/utils/parseData.ts) and maps each item to `id`, `slug`, `title` and optional `featuredImage`.
4. Check the [overview](app.md) against the response `{ items, hasNextPage }`. Test a populated page, the final page, no matches and invalid query input.

### Detail and other consumers

- [GET /api/posters/poster](../server/api/posters/poster.get.ts) accepts `slug`. [PosterSchema](../server/schemas/PosterSchema.ts) validates a WordPress array. The schema maps the first record to `Poster` or returns `undefined` for an empty array. The handler returns 404 for a missing poster. Keep malformed payloads distinguishable from missing records.
- Update the requested fields, Zod schema and mapped type together. Preserve optional featured media, split embedded terms into subjects and sources, and expose a PDF only when the ACF value is a string.
- The poster date comes from `acf.date` in `YYYYMMDD` format. Check the [poster RSS feed](../server/routes/rss/posters.ts) separately when changing dates or taxonomy mapping. It requests `/api/posters/posters?view=feed&pageSize=20` for dates, subjects and enclosures.
- Check [autocomplete](../server/api/posters/search.get.ts) and the [daily poster](../server/api/posters/daily-poster.get.ts) before changing shared schemas. Keep their smaller payloads intact.
