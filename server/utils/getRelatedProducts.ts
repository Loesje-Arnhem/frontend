import type { PostFields } from '../schemas/PostSchema'

export default (page: {
  acf: Pick<PostFields, 'related_products_products' | 'related_products_title'>
}) => {
  const { related_products_products, related_products_title } = page.acf

  if (!related_products_products || !related_products_products.length) {
    return undefined
  }

  const productIds: number[] = related_products_products.map(
    product => product.product.ID,
  )

  const products: RelatedProducts = {
    title: related_products_title ?? undefined,
    productIds,
  }
  return products
}
