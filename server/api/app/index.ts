import { z } from 'zod'
import { AppPostersSchema } from '~~/server/schemas/AppSchema'

const ids = z.string().regex(/^(?:\d+(?:,\d+)*)?$/).optional()
const querySchema = z.object({
  pageSize: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().positive().max(100)).default(20),
  page: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().positive()).default(1),
  include: ids,
  exclude: ids,
  subjectIds: ids,
  search: z.string().optional(),
})

export default defineEventHandler(async (event): Promise<AppPosterList> => {
  const query = await getValidatedQuery(event, querySchema.parse)
  const url = getUrl({
    ...query,
    type: 'posters',
    fields: ['title', 'slug'],
    image: true,
  })

  const response = await $fetch.raw(url)
  const { items, totalPages } = parseData({
    items: response._data,
    totalPages: response.headers.get('X-WP-TotalPages'),
  }, AppPostersSchema)

  return { items, hasNextPage: query.page < totalPages }
})
