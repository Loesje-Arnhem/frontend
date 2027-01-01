import { FeedPostersSchema } from '~~/server/schemas/PostersSchema'

export default defineEventHandler(async (): Promise<PosterList> => {
  const url = getUrl({
    type: 'posters',
    fields: ['title', 'slug', 'date', 'acf'],
    image: true,
    page: 1,
    pageSize: 20,
  })

  const response = await $fetch.raw(url)
  const { items, totalPages } = parseData({
    items: response._data,
    totalPages: response.headers.get('X-WP-TotalPages'),
  }, FeedPostersSchema)

  return { items, hasNextPage: 1 < totalPages }
})
