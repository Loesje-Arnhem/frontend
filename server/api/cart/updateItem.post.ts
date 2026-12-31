import { z } from 'zod'

const bodySchema = z.object({
  key: z.string().trim().min(1),
  quantity: z.number().int().positive(),
})

export default defineEventHandler(async (event): Promise<Cart> => {
  const body = await readValidatedBody(event, bodySchema.parse)
  return updateCart(event, 'update-item', body)
})
