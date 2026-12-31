import { z } from 'zod'
import { PostSchema } from '~~/server/schemas/PostSchema'

const querySchema = z.object({
  slug: z.string().trim().min(1),
})

export default defineEventHandler(async (event): Promise<Post> => {
  const { slug } = await getValidatedQuery(event, querySchema.parse)
  const url = getUrl({
    slug,
    image: true,
    type: 'posts',
    fields: ['title', 'content', 'yoast_head_json', 'date', 'acf', 'excerpt'],
  })

  const post = parseData(await $fetch(url), PostSchema)
  if (!post) {
    throw createError({ statusCode: 404, statusMessage: 'Post not found' })
  }

  return post
})
