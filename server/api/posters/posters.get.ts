import { z } from 'zod'
import { FeedPostersSchema, PostersSchema } from '~~/server/schemas/PostersSchema'

const ids = z.string().regex(/^(?:\d+(?:,\d+)*)?$/).optional()
const date = z.union([z.iso.date(), z.literal('')]).optional()
const querySchema = z.object({
  page: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().positive()).default(1),
  pageSize: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().positive().max(100)).default(20),
  include: ids,
  exclude: ids,
  subjectIds: ids,
  sourceIds: ids,
  search: z.string().optional(),
  dateBefore: date,
  dateAfter: date,
  view: z.enum(['summary', 'feed']).default('summary'),
})

export default defineEventHandler(async (event): Promise<PosterList> => {
  const { view, dateBefore, dateAfter, ...query } = await getValidatedQuery(event, querySchema.parse)
  const feed = view === 'feed'
  const url = getUrl({
    ...query,
    type: 'posters',
    fields: feed ? ['title', 'slug', 'date', 'acf'] : ['title', 'slug'],
    image: true,
    dateBefore: dateBefore ? getDate(dateBefore) : undefined,
    dateAfter: dateAfter ? getDate(dateAfter) : undefined,
  })

  const response = await $fetch.raw(url)
  const { items, totalPages } = parseData({
    items: response._data,
    totalPages: response.headers.get('X-WP-TotalPages'),
  }, feed ? FeedPostersSchema : PostersSchema)

  return { items, hasNextPage: query.page < totalPages }
})
