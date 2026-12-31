import { z } from 'zod'
import { NewsletterSchema } from '~~/server/schemas/FormSchema'

const bodySchema = z.object({
  email: z.email(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  list: z.enum(['website', 'products']).optional(),
  products: z.boolean().optional(),
})

const errorSchema = z.object({ data: z.object({ error: z.object({ code: z.string() }) }) })

export default defineEventHandler(async (event): Promise<FormSuccess> => {
  const body = await readValidatedBody(event, bodySchema.parse)
  const { newsletter } = useRuntimeConfig()
  const listId = newsletter.list[body.list ?? (body.products ? 'products' : 'website')]
  try {
    const response = await $fetch(`https://emailoctopus.com/api/1.5/lists/${listId}/contacts`, {
      method: 'POST',
      body: {
        api_key: newsletter.api_key,
        email_address: body.email,
        status: 'SUBSCRIBED',
        fields: { FirstName: body.firstName, LastName: body.lastName },
      },
    })
    return parseData(response, NewsletterSchema)
  }
  catch (error) {
    const code = errorSchema.safeParse(error).data?.data.error.code
    if (code === 'MEMBER_EXISTS_WITH_EMAIL_ADDRESS') {
      return 1
    }
    throw createError({
      statusCode: code ? 400 : 502,
      data: { message: code === 'INVALID_PARAMETERS' ? 'invalidParameters' : 'formError' },
    })
  }
})
