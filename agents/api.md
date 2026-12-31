# Nitro and WordPress

Trace a poster field from the request through the schema and handler to its consumers. The [app types](../app/types/Content.ts) describe the mapped poster data. WordPress payloads have a different shape.

## Archive

1. [GET /api/posters/posters](../server/api/posters/posters.get.ts) validates the query with [PostersQuerySchema](../server/schemas/PostersSchema.ts). Defaults are page 1 and 20 items per page. Preserve comma-separated ID lists for subjects, sources and favorites.
2. [getUrl](../server/utils/getUrl.ts) uses the REST base from [app.config.ts](../app/app.config.ts). It maps `subjectIds` and `sourceIds` to `subjects` and `sources`. The handler converts date filters with [getDate](../server/utils/getDate.ts) before building `date_before` and `date_after`.
3. Keep access to the raw response headers. The handler compares the page with `X-WP-TotalPages` to produce `hasNextPage`. It validates the body through [parseData](../server/utils/parseData.ts) and maps each item to `id`, `slug` and `featuredImage`.
4. Check the [overview](app.md) against the response `{ items, hasNextPage }`. Test a populated page, the final page, no matches and invalid query input.

## Detail and other consumers

- [GET /api/posters/poster](../server/api/posters/poster.get.ts) accepts `slug`. [PosterSchema](../server/schemas/PosterSchema.ts) validates a WordPress array. The handler maps the first record to `IPoster` or returns `null` for an empty array. Keep malformed payloads distinguishable from missing records.
- Update the requested fields, Zod schema and mapped type together. Preserve optional featured media, split embedded terms into subjects and sources, and expose a PDF only when the ACF value is a string.
- The poster date comes from `acf.date` in `YYYYMMDD` format. Check the [poster RSS feed](../server/routes/rss/posters.ts) separately when changing dates or taxonomy mapping. It fetches WordPress data independently.
- Check [autocomplete](../server/api/posters/search.get.ts) and the [daily poster](../server/api/posters/daily-poster.get.ts) before changing shared schemas. Keep their smaller payloads intact.
