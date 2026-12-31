import { PosterTotalSchema } from '~~/server/schemas/PostersSchema'

export default defineCachedEventHandler(async (): Promise<PosterTotal> => {
  const url = getUrl({
    type: 'posters',
    fields: [],
    pageSize: 1,
  })

  const response = await $fetch.raw(url)
  const { total } = parseData({
    items: response._data,
    total: response.headers.get('X-WP-TotalPages'),
  }, PosterTotalSchema)

  return { total }
}, { maxAge: 60 * 60 * 24 * 30 })
