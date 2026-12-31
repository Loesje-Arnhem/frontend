import { z } from 'zod'
import { billingAddress, shippingAddress } from './CartSchema'

export const CheckoutSchema: z.ZodType<CheckoutResult> = z.object({
  order_id: z.number(),
  status: z.string(),
  order_key: z.string(),
  customer_note: z.string(),
  customer_id: z.number(),
  shipping_address: shippingAddress,
  billing_address: billingAddress,
  payment_method: z.string(),
  payment_result: z.object({
    payment_status: z.string(),
    payment_details: z.array(z.unknown()),
    redirect_url: z.string(),
  }),
})
