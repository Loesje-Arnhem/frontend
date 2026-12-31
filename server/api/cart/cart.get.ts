import { CartSchema } from '~~/server/schemas/CartSchema'

export default defineEventHandler(async (event): Promise<Cart> => {
  const url = getUrl({ api: 'woocommerceStore', type: 'cart' })
  const response = await $fetch.raw(url, { headers: storeHeaders(event) })
  const cart = parseData(response._data, CartSchema)

  setResponseHeader(event, 'nonce', response.headers.get('nonce') ?? '')
  setResponseHeader(event, 'token', response.headers.get('cart-token') ?? '')
  return cart
})
