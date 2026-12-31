import type { H3Event } from 'h3'
import { z } from 'zod'
import { CartSchema } from '~~/server/schemas/CartSchema'

export const storeHeaders = (event: H3Event) => {
  const { nonce, token } = parseCookies(event)
  const headers = new Headers()
  if (nonce) {
    headers.set('nonce', nonce)
  }
  if (token) {
    headers.set('cart-token', token)
  }
  return headers
}

const storeError = z.object({ data: z.object({ message: z.string() }) })

export const handleStoreError = (error: unknown): never => {
  const parsed = storeError.safeParse(error)
  throw createError({
    statusCode: 400,
    data: { message: parsed.success ? parsed.data.data.message : 'Er ging iets mis. Probeer het opnieuw.' },
  })
}

export const updateCart = async (
  event: H3Event,
  action: 'add-item' | 'update-item' | 'remove-item' | 'apply-coupon' | 'remove-coupon',
  params: Record<string, unknown>,
): Promise<Cart> => {
  const url = getUrl({ api: 'woocommerceStore', type: `cart/${action}` as const })
  const response = await $fetch(url, {
    method: 'POST',
    headers: storeHeaders(event),
    ...(action === 'add-item' ? { body: params } : { query: params }),
  }).catch(handleStoreError)

  return parseData(response, CartSchema)
}
