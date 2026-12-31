import { z } from 'zod'
import { media, productFields, titleFields } from './ContentFields'
import { TermsSchema } from './TermsSchema'

export const posterFields = {
  ...titleFields,
  slug: z.string(),
}

export const posterMedia = {
  'wp:featuredmedia': media,
  '_embedded': z.object({
    'wp:featuredmedia': media,
    'wp:term': TermsSchema.optional(),
  }).optional(),
}

export const posterDate = z.string().nullish().transform((date) => {
  if (!date) {
    return undefined
  }
  return date.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3')
}).pipe(z.iso.date().optional())

const poster = z.object({
  ...posterFields,
  ...posterMedia,
  acf: productFields.extend({
    pdf: z.union([z.boolean(), z.string(), z.number()]).nullish()
      .transform(value => typeof value === 'string' ? value : undefined),
    date: posterDate,
  }),
}).transform((item): Poster => {
  const tags = item._embedded?.['wp:term']?.flat() ?? []
  const images = item['wp:featuredmedia'] ?? item._embedded?.['wp:featuredmedia']
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    featuredImage: getFeaturedImage(images, item.title),
    date: item.acf.date ? new Date(item.acf.date).toString() : undefined,
    pdf: item.acf.pdf,
    subjects: getTagsByType(tags, 'subject'),
    sources: getTagsByType(tags, 'source'),
    relatedProducts: getRelatedProducts(item),
  }
})

export const PosterSchema = z.array(poster).transform(([item]) => item)
