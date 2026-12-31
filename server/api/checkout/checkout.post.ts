import { z } from 'zod'
import { billingAddress, shippingAddress } from '~~/server/schemas/CartSchema'
import { CheckoutSchema } from '~~/server/schemas/CheckoutSchema'

const address = shippingAddress.omit({ phone: true })
const bodySchema = z.object({
  billing_address: billingAddress.omit({ phone: true }).extend({ email: z.email() }),
  shipping_address: address,
  payment_method: z.string().trim().min(1),
  shipToDifferentAddress: z.boolean(),
})

export default defineEventHandler(async (event): Promise<CheckoutResult> => {
  const { billing_address, shipping_address, payment_method, shipToDifferentAddress }
    = await readValidatedBody(event, bodySchema.parse)

  const url = getUrl({ api: 'woocommerceStore', type: 'checkout' })
  const response = await $fetch(url, {
    method: 'POST',
    headers: storeHeaders(event),
    body: {
      payment_method,
      billing_address,
      shipping_address: shipToDifferentAddress ? shipping_address : address.parse(billing_address),
    },
  }).catch(handleStoreError)

  return parseData(response, CheckoutSchema)
})
