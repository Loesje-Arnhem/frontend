import { z } from 'zod'

export const TermSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  slug: z.string(),
  taxonomy: z.enum(['source', 'subject']),
})

export const TermsSchema = z.array(z.array(TermSchema))
