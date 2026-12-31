import { z } from 'zod'
import { detailSchema, mapContent } from './ContentFields'

export const PostSchema: z.ZodType<Post | undefined> = z.array(
  detailSchema.extend({ date: z.string() }),
).transform(([item]) => item && { ...mapContent(item), date: item.date })
