import type { z } from 'zod'
import type { contentFields } from '~~/server/schemas/ContentFields'

export default ({ acf }: { acf: z.output<typeof contentFields> }): RelatedPosters => ({
  title: acf.related_posters_search || null,
  search: acf.related_posters_title || null,
  subjects: acf.related_posters_subjects,
  posterIds: acf.related_posters_posters.flatMap(({ poster }) => poster ? [poster.ID] : []),
})
