import type { z } from 'zod'
import type { productFields } from '~~/server/schemas/ContentFields'

export default ({ acf }: { acf: z.output<typeof productFields> }): RelatedProducts | undefined => {
  const productIds = acf.related_products_products.flatMap(({ product }) => product ? [product.ID] : [])
  if (!productIds.length) {
    return undefined
  }

  return { productIds, title: acf.related_products_title }
}
