# Pages and components

Check `defineI18nRoute` before changing links. The [poster parent page](../app/pages/posters.vue) renders the navigation and child page, keyed by the full route.

| Dutch URL | Page | What to check |
| --- | --- | --- |
| `/posters` | [Archive](../app/pages/posters/index.vue) | Search, filters, selected tags and pagination |
| `/posters/[slug]` | [Detail](../app/pages/posters/details.vue) | Image, PDF, favorites, metadata and related posters |
| `/posters/favorieten` | [Favorites](../app/pages/posters/favorites.vue) | Saved IDs and the empty state |
| `/dagelijkse-poster` | [Daily poster](../app/pages/daily-poster.vue) | Client rendering through [DailyPoster](../app/components/DailyPoster.client.vue) |

## Changing a view

- Follow [useTags](../app/composables/useTags.ts) and [useState](../app/composables/useState.ts) into [PostersOverviewSection](../app/components/Posters/PostersOverview/PostersOverviewSection.vue). The overview disables automatic fetch watching. Include new filters in both the query and the manual refresh logic.
- Load a second page, change a filter, then clear it. Page one should replace the old results. Later pages should append once. Check an empty search and back navigation.
- Favorites pass saved IDs as `include`. Keep [local storage access](../app/composables/useFavorites.ts) client-side. Add a favorite, reload and remove the last one. An empty selection must never fetch the entire archive as favorites.
- Related posters use subject IDs and exclude the current poster. Check that the current poster stays out of the results when changing the [API](api.md).
- Keep feature components under [Posters](../app/components/Posters/) and local styles scoped. Check [base.css](../app/assets/css/base.css) before introducing global styles. Verify keyboard access, image alternatives and small-screen layouts.

## Data fetching

- Use `useFetch` for API data in page and component setup. Pass parameters through `query` and let Nuxt infer the response type from the internal route. Reserve `useAsyncData` for custom asynchronous work that cannot be expressed with `useFetch`.
- Await detail requests before reading metadata. Preserve slug-specific keys as in [post details](../app/pages/posts/details.vue) and [poster details](../app/pages/posters/details.vue). For simple ID lookups, follow the [news overview](../app/pages/posts/index.vue) and let Nuxt generate the key.
- Keep `$fetch` for Nitro handlers and imperative actions. Verify direct loads, client navigation between records and missing records after changing a detail request.

## Page error handling

The detail page uses a slug-specific async data key. Handle fetch errors and missing data before reading fields for `useMeta` or `useSchemaOrg`. The poster detail endpoint returns HTTP 404 for an unknown slug. When changing this flow, test a missing poster on direct load and client navigation, including the HTTP status on direct load. Handle later refresh failures in the component that requests more results.
