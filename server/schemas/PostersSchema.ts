import { z } from 'zod'
import { feedEnclosure, mediaFields, titleFields, totalPages } from './ContentFields'
import { posterDate, posterFields, posterMedia } from './PosterSchema'

export const DailyPostersSchema: z.ZodType<Image | undefined> = z.array(z.object({
  ...titleFields,
  ...mediaFields,
})).transform(([item]) => {
  if (!item) {
    return undefined
  }

  return getFeaturedImage(item['wp:featuredmedia'] ?? item._embedded?.['wp:featuredmedia'], item.title)
})

export const PosterSearchSchema = z.array(z.object(posterFields))

const listItem = z.object({
  ...posterFields,
  ...mediaFields,
}).transform((item): PosterListItem => ({
  id: item.id,
  slug: item.slug,
  title: item.title,
  featuredImage: getFeaturedImage(item['wp:featuredmedia'] ?? item._embedded?.['wp:featuredmedia'], item.title),
}))

export const PostersSchema = z.object({
  totalPages,
  items: z.array(listItem),
})

const feedItem = z.object({
  ...posterFields,
  ...posterMedia,
  date: z.string(),
  acf: z.object({ date: posterDate }),
}).transform((item): PosterListItem => {
  const images = item['wp:featuredmedia'] ?? item._embedded?.['wp:featuredmedia']
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    date: item.acf.date ?? item.date,
    subjects: getTagsByType(item._embedded?.['wp:term']?.flat() ?? [], 'subject'),
    featuredImage: getFeaturedImage(images, item.title),
    enclosure: feedEnclosure(images),
  }
})

export const FeedPostersSchema = PostersSchema.extend({ items: z.array(feedItem) })

export const PosterTotalSchema = z.object({
  items: z.array(z.object({ id: z.number().int().positive() })),
  total: totalPages,
})
