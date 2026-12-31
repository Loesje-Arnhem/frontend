import { z } from 'zod'
import { totalPages } from './ContentFields'
import { posterFields, posterMedia } from './PosterSchema'

export const AppPostersSchema = z.object({
  totalPages,
  items: z.array(z.object({
    ...posterFields,
    ...posterMedia,
  }).transform((item) => {
    const terms = item._embedded?.['wp:term']?.flat() ?? []
    const images = item['wp:featuredmedia'] ?? item._embedded?.['wp:featuredmedia']
    return {
      id: item.id,
      slug: item.slug,
      title: item.title,
      featuredImage: getFeaturedImage(images, item.title),
      subjectIds: terms.filter(term => term.taxonomy === 'subject').map(term => term.id),
    }
  })),
})
