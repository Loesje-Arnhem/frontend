import { z } from 'zod'
import { FeaturedImageSchema } from './FeaturedImageSchema'

export const rendered = z.object({ rendered: z.string() }).transform(value => value.rendered)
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

const acfReference = z.object({ ID: z.number() }).or(z.literal(false).transform(() => undefined))

const acf = z.object({
  youtube_id: z.string(),
  related_posters_title: z.string(),
  related_posters_search: z.string(),
  related_posters_subjects: acfArray(z.number()),
  related_posters_posters: acfArray(z.object({ poster: acfReference }))
    .transform(rows => rows.flatMap(({ poster }) => poster ? [{ poster }] : [])),
  related_products_title: z.string().nullish().transform(value => value ?? undefined),
  related_products_products: acfArray(z.object({ product: acfReference })),
})

export type ParsedPostFields = z.output<typeof acf>
export type PostFields = Omit<z.input<typeof acf>, 'related_posters_posters'> & {
  related_posters_posters?: ParsedPostFields['related_posters_posters'] | false
}

export const PostSchema: z.ZodType<Post | undefined> = z.array(z.object({
  ...postFields,
  ...postMedia,
  content: rendered,
  excerpt: rendered,
  yoast_head_json: z.looseObject({ metaDesc: z.string().optional() }).optional(),
  acf,
})).transform(([item]) => {
  if (!item) {
    return undefined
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
