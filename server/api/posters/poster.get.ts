import { z } from 'zod'
import { PosterSchema } from '~~/server/schemas/PosterSchema'

const querySchema = z.object({
  slug: z.string().trim().min(1),
})

export default defineEventHandler(async (event): Promise<Poster> => {
  const { slug } = await getValidatedQuery(event, querySchema.parse)
  const url = getUrl({
    slug,
    image: true,
    type: 'posters',
    fields: ['title', 'slug', 'acf'],
  })

  const poster = parseData(await $fetch(url), PosterSchema)
  if (!poster) {
    throw createError({ statusCode: 404, statusMessage: 'Poster not found' })
  }

  return poster
})
