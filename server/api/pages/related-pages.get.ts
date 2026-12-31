import { z } from 'zod'
import { RelatedPagesSchema } from '~~/server/schemas/PageSchema'

const querySchema = z.object({
  parentId: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().nonnegative()),
  exclude: z.string().regex(/^\d+(,\d+)*$/).optional(),
})

export default defineEventHandler(async (event): Promise<RelatedPage[]> => {
  const { parentId, exclude } = await getValidatedQuery(event, querySchema.parse)
  const { wpUrl } = useAppConfig()
  const url = getUrl({
    parent: parentId,
    exclude,
    type: 'pages',
    fields: ['title', 'excerpt', 'link'],
  })

  const pages = parseData(await $fetch(url), RelatedPagesSchema)
  return pages.map(({ link, ...page }) => ({ ...page, uri: link.replace(wpUrl, '') }))
})
