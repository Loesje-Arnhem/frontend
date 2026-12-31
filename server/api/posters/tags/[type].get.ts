import { z } from 'zod'
import { TermSchema } from '~~/server/schemas/TermsSchema'

const paramsSchema = z.object({
  type: z.enum(['sources', 'subjects']),
})

const tagsSchema = z.array(TermSchema)

export default defineEventHandler(async (event): Promise<PosterTag[]> => {
  const { type } = await getValidatedRouterParams(event, paramsSchema.parse)
  const url = getUrl({
    type,
    fields: ['name', 'slug', 'taxonomy'],
    pageSize: 99,
  })

  const terms = parseData(await $fetch(url), tagsSchema)
  return getTagsByType(terms, type === 'sources' ? 'source' : 'subject')
})
