import { z } from 'zod'
import { FeaturedImageSchema } from './FeaturedImageSchema'

const rendered = z.object({ rendered: z.string() }).transform(value => value.rendered)
const media = z.array(FeaturedImageSchema.omit({ _links: true })).optional()

export const postFields = {
  id: z.number().int().positive(),
  title: rendered,
  date: z.string(),
}

export const postMedia = {
  'wp:featuredmedia': media,
  '_embedded': z.object({ 'wp:featuredmedia': media }).optional(),
}

const acfArray = <T extends z.ZodType>(item: T) =>
  z.array(item).or(z.literal(false)).transform(value => value || []).default([])

const acf = z.object({
  youtube_id: z.string(),
  related_posters_title: z.string(),
  related_posters_search: z.string(),
  related_posters_subjects: acfArray(z.number()),
  related_posters_posters: acfArray(z.object({
    poster: z.object({ ID: z.number() }),
  })),
  related_products_title: z.string().nullish().transform(value => value ?? undefined),
  related_products_products: acfArray(z.object({
    product: z.object({ ID: z.number() }),
  })),
})

export type PostFields = z.input<typeof acf>

export const PostSchema: z.ZodType<Post | null> = z.array(z.object({
  ...postFields,
  ...postMedia,
  content: rendered,
  excerpt: rendered,
  yoast_head_json: z.looseObject({ metaDesc: z.string().optional() }).optional(),
  acf,
})).transform(([item]) => {
  if (!item) {
    return null
  }

  return {
    id: item.id,
    title: item.title,
    date: item.date,
    content: item.content,
    description: stripHtmlTags(item.excerpt),
    seo: item.yoast_head_json,
    youtubeId: item.acf.youtube_id || undefined,
    featuredImage: getFeaturedImage(item['wp:featuredmedia'] ?? item._embedded?.['wp:featuredmedia']),
    relatedPosters: getRelatedPosters(item),
    relatedProducts: getRelatedProducts(item),
  }
})

export const RssPostsSchema = z.array(z.object({
  ...postFields,
  ...postMedia,
  slug: z.string(),
  content: rendered,
}))
