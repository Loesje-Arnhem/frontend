import { z } from 'zod'
import { FeaturedImageSchema } from './FeaturedImageSchema'

export const rendered = z.object({ rendered: z.string() }).transform(value => value.rendered)
export const media = z.array(FeaturedImageSchema.omit({ _links: true })).optional()
export const mediaFields = {
  'wp:featuredmedia': media,
  '_embedded': z.object({ 'wp:featuredmedia': media }).optional(),
}

export const titleFields = {
  id: z.number().int().positive(),
  title: rendered,
}

export const totalPages = z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().nonnegative())

export const feedEnclosure = (images: z.output<typeof media>): FeedEnclosure | undefined => {
  const image = images?.[0]?.media_details?.sizes?.medium_large
  return image && { url: image.source_url, type: image.mime_type, size: image.filesize }
}

const acfArray = <T extends z.ZodType>(item: T) =>
  z.array(item).or(z.literal(false)).transform(value => value || []).default([])

const acfReference = z.object({ ID: z.number().int().positive() })
  .or(z.literal(false).transform(() => undefined))

export const productFields = z.object({
  related_products_title: z.string().nullish().transform(value => value ?? undefined),
  related_products_products: acfArray(z.object({ product: acfReference })),
})

export const contentFields = productFields.extend({
  youtube_id: z.string().nullish(),
  related_posters_title: z.string().nullish(),
  related_posters_search: z.string().nullish(),
  related_posters_subjects: acfArray(z.number()),
  related_posters_posters: acfArray(z.object({ poster: acfReference }))
    .transform(rows => rows.flatMap(({ poster }) => poster ? [{ poster }] : [])),
})

export const detailSchema = z.object({
  ...titleFields,
  ...mediaFields,
  content: rendered,
  excerpt: rendered,
  yoast_head_json: z.looseObject({ metaDesc: z.string().optional() }).optional(),
  acf: contentFields,
})

export const mapContent = (item: z.output<typeof detailSchema>) => ({
  id: item.id,
  title: item.title,
  content: item.content,
  description: stripHtmlTags(item.excerpt),
  seo: item.yoast_head_json,
  youtubeId: item.acf.youtube_id || undefined,
  featuredImage: getFeaturedImage(item['wp:featuredmedia'] ?? item._embedded?.['wp:featuredmedia']),
  relatedPosters: getRelatedPosters(item),
  relatedProducts: getRelatedProducts(item),
})
