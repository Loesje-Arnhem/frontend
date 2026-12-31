import { z } from 'zod'
import { mediaFields, totalPages } from './ContentFields'

export const sitemapSchema = (prefix: string) => z.object({
  totalPages,
  items: z.array(z.object({
    link: z.url(),
    modified: z.iso.datetime({ local: true, offset: true }),
    ...mediaFields,
  }).transform((item): SitemapEntry => {
    const image = getFeaturedImage(item['wp:featuredmedia'] ?? item._embedded?.['wp:featuredmedia'])
    return {
      loc: prefix + new URL(item.link).pathname.slice(1),
      modified: new Date(item.modified),
      images: image ? [{ loc: image.src, title: image.alt, caption: image.alt }] : undefined,
    }
  })),
})
