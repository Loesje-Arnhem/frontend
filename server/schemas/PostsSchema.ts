import { z } from 'zod'
import { postFields } from './PostSchema'

export const PostsSchema = z.object({
  totalPages: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().nonnegative()),
  items: z.array(z.object({
    ...postFields,
    slug: z.string(),
    excerpt: z.object({ rendered: z.string() }).transform(value => value.rendered),
  })),
})
