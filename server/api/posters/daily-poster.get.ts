import { z } from 'zod'
import { DailyPostersSchema } from '~~/server/schemas/PostersSchema'

const querySchema = z.object({
  date: z.string().regex(/^\d{8}$/)
    .transform(value => value.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3'))
    .pipe(z.iso.date())
    .transform(getDate),
})

export default defineCachedEventHandler(async (event): Promise<Image> => {
  const { date } = await getValidatedQuery(event, querySchema.parse)
  const url = getUrl({
    type: 'daily-posters',
    fields: ['title'],
    image: true,
    date,
  })

  const image = parseData(await $fetch(url), DailyPostersSchema)
  if (!image) {
    throw createError({ statusCode: 204 })
  }

  return image
}, { maxAge: 60 * 60 * 24 })
