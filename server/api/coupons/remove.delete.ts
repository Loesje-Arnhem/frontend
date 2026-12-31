import { z } from 'zod'

const bodySchema = z.object({
  code: z.string().trim().min(1),
})

export default defineEventHandler(async (event): Promise<Cart> => {
  const body = await readValidatedBody(event, bodySchema.parse)
  return updateCart(event, 'remove-coupon', body)
})
