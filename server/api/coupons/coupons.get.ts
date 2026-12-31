import { z } from 'zod'
import { CartSchema } from '~~/server/schemas/CartSchema'

const querySchema = z.object({ coupon: z.string().trim().min(1) })

export default defineEventHandler(async (event): Promise<Cart> => {
  const { coupon } = await getValidatedQuery(event, querySchema.parse)
  const url = getUrl({ api: 'woocommerceStore', type: 'cart' })
  const response = await $fetch(url, { headers: storeHeaders(event) }).catch(handleStoreError)
  const cart = parseData(response, CartSchema)
  if (!cart.coupons.some(item => item.code.toLowerCase() === coupon.toLowerCase())) {
    throw createError({ statusCode: 404, statusMessage: 'Coupon not found' })
  }
  return cart
})
