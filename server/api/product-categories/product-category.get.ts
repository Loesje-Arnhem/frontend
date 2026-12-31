import { z } from 'zod'
import { productCategorySchema } from '~~/server/schemas/ProductCategorySchema'

const querySchema = z.object({ slug: z.string().trim().min(1) })

export default defineEventHandler(async (event): Promise<ProductCategory> => {
  const { slug } = await getValidatedQuery(event, querySchema.parse)
  const url = getUrl({
    type: 'products/categories',
    fields: ['name', 'description', 'slug'],
    slug,
    isCommerce: true,
  })

  const category = parseData(await $fetch(url), productCategorySchema(slug))
  if (!category) {
    throw createError({ statusCode: 404, statusMessage: 'Category not found' })
  }
  return category
})
