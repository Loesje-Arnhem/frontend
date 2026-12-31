import { z } from 'zod'
import { RelatedPagesSchema } from '~~/server/schemas/PageSchema'

const querySchema = z.object({
  parentId: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().nonnegative()),
  exclude: z.string().regex(/^\d+(,\d+)*$/).optional(),
})

export default defineEventHandler(async (event): Promise<RelatedPage[]> => {
  const { parentId, exclude } = await getValidatedQuery(event, querySchema.parse)
  const url = getUrl({
    parent: parentId,
    exclude,
    type: 'pages',
    fields: ['title', 'excerpt', 'link'],
  })

  return parseData(await $fetch(url), RelatedPagesSchema)
})
