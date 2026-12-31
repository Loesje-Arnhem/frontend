import { z } from 'zod'
import { FeedPostsSchema, PostsSchema } from '~~/server/schemas/PostsSchema'

const querySchema = z.object({
  view: z.enum(['summary', 'feed']).default('summary'),
  page: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().positive()).default(1),
  pageSize: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().positive().max(100)).optional(),
  exclude: z.string().regex(/^\d+(,\d+)*$/).optional(),
})

export default defineEventHandler(async (event): Promise<PostList> => {
  const { page, pageSize, exclude, view } = await getValidatedQuery(event, querySchema.parse)
  const feed = view === 'feed'
  const fields = ['title', 'excerpt', 'date', 'slug']
  if (feed) {
    fields.push('content')
  }

  const url = getUrl({
    type: 'posts',
    fields,
    image: feed,
    pageSize,
    page,
    exclude,
  })

  const response = await $fetch.raw(url)
  const { items, totalPages } = parseData({
    items: response._data,
    totalPages: response.headers.get('X-WP-TotalPages'),
  }, feed ? FeedPostsSchema : PostsSchema)

  return { items, hasNextPage: page < totalPages }
})
