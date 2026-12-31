import { z } from 'zod'
import { PosterSearchSchema } from '~~/server/schemas/PostersSchema'

const querySchema = z.object({
  search: z.string(),
})

export default defineEventHandler(async (event): Promise<PosterSearchResult[]> => {
  const { search } = await getValidatedQuery(event, querySchema.parse)
  if (search.length < 3) {
    return []
  }

  const url = getUrl({
    type: 'posters',
    fields: ['title', 'slug'],
    pageSize: 10,
    search,
  })

  return parseData(await $fetch(url), PosterSearchSchema)
})
