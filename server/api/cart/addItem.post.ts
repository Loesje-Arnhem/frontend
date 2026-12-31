import { z } from 'zod'
import { variation } from '~~/server/schemas/CartSchema'

const bodySchema = z.object({
  id: z.number().int().positive(),
  quantity: z.number().int().positive(),
  variation: variation.default([]),
})

export default defineEventHandler(async (event): Promise<Cart> => {
  const body = await readValidatedBody(event, bodySchema.parse)
  return updateCart(event, 'add-item', body)
})
