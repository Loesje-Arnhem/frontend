import { z } from 'zod'
import { PageBySlugSchema, PageSchema } from '~~/server/schemas/PageSchema'

const querySchema = z.object({
  slug: z.string().trim().min(1).optional(),
  id: z.string().regex(/^[1-9]\d*$/).optional(),
}).refine(({ slug, id }) => Boolean(slug) !== Boolean(id), 'Provide either a slug or an ID')

export default defineEventHandler(async (event): Promise<Page> => {
  const { slug, id } = await getValidatedQuery(event, querySchema.parse)
  const url = getUrl({
    slug,
    id,
    image: true,
    type: 'pages',
    fields: ['title', 'content', 'yoast_head_json', 'parent', 'acf', 'excerpt'],
  })

  const response = await $fetch(url)
  const page = slug ? parseData(response, PageBySlugSchema) : parseData(response, PageSchema)
  if (!page) {
    throw createError({ statusCode: 404, statusMessage: 'Page not found' })
  }

  return page
})
