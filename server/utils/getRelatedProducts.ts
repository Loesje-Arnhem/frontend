import type { ParsedPostFields, PostFields } from '../schemas/PostSchema'

export default (page: {
  acf: Pick<PostFields | ParsedPostFields, 'related_products_products' | 'related_products_title'>
}) => {
  const { related_products_products, related_products_title } = page.acf

  const productIds = (related_products_products || []).flatMap(
    ({ product }) => product ? [product.ID] : [],
  )

  if (!productIds.length) {
    return undefined
  }

  const products: RelatedProducts = {
    title: related_products_title ?? undefined,
    productIds,
  }
  return products
}
