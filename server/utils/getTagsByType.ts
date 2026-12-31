import type { z } from 'zod'
import type { TermSchema } from '~~/server/schemas/TermsSchema'

export const getTagsByType = (
  terms: z.output<typeof TermSchema>[],
  type: PosterTag['type'],
): PosterTag[] => terms
  .filter(term => term.taxonomy === type)
  .map(({ id, slug, name }) => ({ id, slug, title: name, type }))
