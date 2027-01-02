import { z } from 'zod'
import { PostsSchema } from '~~/server/schemas/PostsSchema'

const querySchema = z.object({
  page: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().positive()).default(1),
  pageSize: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().positive().max(100)).optional(),
  exclude: z.string().regex(/^\d+(,\d+)*$/).optional(),
})

export default defineEventHandler(async (event): Promise<PostList> => {
  const { page, pageSize, exclude } = await getValidatedQuery(event, querySchema.parse)
  const fields = ['title', 'excerpt', 'date', 'slug']

  const url = getUrl({
    type: 'posts',
    fields,
    pageSize,
    page,
    exclude,
  })

  const response = await $fetch.raw(url)
  const { items, totalPages } = parseData({
    items: response._data,
    totalPages: response.headers.get('X-WP-TotalPages'),
  }, PostsSchema)

  return { items, hasNextPage: page < totalPages }
})
