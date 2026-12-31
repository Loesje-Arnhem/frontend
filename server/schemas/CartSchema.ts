import { z } from 'zod'
import { amount, storeImage, storePrices } from './ProductSchema'

export const shippingAddress = z.object({
  first_name: z.string(),
  last_name: z.string(),
  company: z.string(),
  address_1: z.string(),
  address_2: z.string(),
  city: z.string(),
  state: z.string(),
  postcode: z.string(),
  country: z.string(),
  phone: z.string(),
})

export const billingAddress = shippingAddress.extend({ email: z.string() })
export const variation = z.array(z.object({ attribute: z.string(), value: z.string() }))

const item = z.object({
  key: z.string(),
  id: z.number().int().positive(),
  quantity: z.number().int().positive(),
  quantity_limits: z.object({ maximum: z.number() }),
  name: z.string(),
  images: z.array(storeImage),
  variation,
  prices: storePrices,
  totals: z.object({ line_total: amount }),
}).transform((item): CartItem => ({
  key: item.key,
  id: item.id,
  title: item.name,
  image: item.images[0],
  quantity: item.quantity,
  quantityMax: item.quantity_limits.maximum,
  variation: item.variation,
  ...item.prices,
  priceTotal: item.totals.line_total,
}))

const coupon = z.object({
  code: z.string(),
  totals: z.object({ total_discount: amount }),
}).transform(item => ({ code: item.code, price: item.totals.total_discount }))

export const CartSchema: z.ZodType<Cart> = z.object({
  items: z.array(item),
  coupons: z.array(coupon),
  totals: z.object({
    total_items: amount,
    total_tax: amount,
    total_shipping: amount.nullable(),
    total_price: amount,
  }),
  shipping_address: shippingAddress,
  billing_address: billingAddress,
  items_count: z.number().int().nonnegative(),
  payment_methods: z.array(z.string()),
}).transform(({ totals, items_count, payment_methods, ...cart }) => ({
  ...cart,
  itemsCount: items_count,
  paymentMethods: payment_methods,
  prices: {
    totalItems: totals.total_items,
    totalTax: totals.total_tax,
    totalShipping: totals.total_shipping ?? 0,
    totalPrice: totals.total_price,
  },
}))
