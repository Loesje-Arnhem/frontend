import { z } from 'zod'
import { ProductSchema } from '~~/server/schemas/ProductSchema'

const querySchema = z.object({ slug: z.string().trim().min(1) })

export default defineEventHandler(async (event): Promise<Product> => {
  const { slug } = await getValidatedQuery(event, querySchema.parse)
  const url = getUrl({
    type: 'products',
    fields: ['name', 'prices', 'images', 'description', 'short_description', 'related_ids', 'attributes'],
    slug,
    isCommerce: true,
  })

  const product = parseData(await $fetch(url), ProductSchema)
  if (!product) {
    throw createError({ statusCode: 404, statusMessage: 'Product not found' })
  }
  return product
})
