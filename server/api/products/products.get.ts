import { z } from 'zod'
import { ProductsSchema } from '~~/server/schemas/ProductSchema'

const querySchema = z.object({
  featured: z.enum(['true', 'false']).optional(),
  productIds: z.string().regex(/^(?:\d+(?:,\d+)*)?$/).optional(),
  categoryId: z.string().regex(/^\d+$/).optional(),
})

export default defineEventHandler(async (event): Promise<ProductListItem[]> => {
  const { featured, productIds, categoryId } = await getValidatedQuery(event, querySchema.parse)
  const url = getUrl({
    type: 'products',
    fields: ['name', 'slug', 'prices', 'images', 'external_url', 'permalink'],
    pageSize: 99,
    featured: featured === 'true',
    include: productIds,
    categoryId,
    isCommerce: true,
  })

  return parseData(await $fetch(url), ProductsSchema)
})
