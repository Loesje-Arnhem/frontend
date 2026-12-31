import { z } from 'zod'

export const storeImage = z.object({
  src: z.string(),
  srcset: z.string(),
  alt: z.string(),
}).transform(({ src, srcset, alt }) => ({ src, alt, srcSet: srcset }))

export const amount = z.string().regex(/^\d+$/).transform(value => Number(value) / 100)

export const storePrices = z.object({
  price: amount,
  regular_price: amount,
}).transform(({ price, regular_price }) => ({
  price,
  regularPrice: price === regular_price ? undefined : regular_price,
}))

const product = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  prices: storePrices,
  images: z.array(storeImage),
})

export const ProductsSchema: z.ZodType<ProductListItem[]> = z.array(product.extend({
  slug: z.string(),
  permalink: z.string(),
  external_url: z.string().nullish(),
}).transform(item => ({
  id: item.id,
  title: item.name,
  slug: item.slug,
  url: item.permalink,
  externalUrl: item.external_url || null,
  image: item.images[0],
  ...item.prices,
})))

const attribute = z.object({
  id: z.number(),
  name: z.string(),
  taxonomy: z.string().nullish(),
  terms: z.array(z.object({ slug: z.string(), name: z.string() })),
}).transform(item => ({ ...item, taxonomy: item.taxonomy || item.name }))

export const ProductSchema: z.ZodType<Product | undefined> = z.array(product.extend({
  description: z.string(),
  short_description: z.string(),
  related_ids: z.array(z.number()).default([]),
  attributes: z.array(attribute),
})).transform(([item]) => item && ({
  id: item.id,
  title: item.name,
  description: item.description,
  excerpt: item.short_description,
  relatedProductIds: item.related_ids,
  images: item.images,
  attributes: item.attributes,
  ...item.prices,
}))
