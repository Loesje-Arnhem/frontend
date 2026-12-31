export type ShippingAddress = {
  first_name: string
  last_name: string
  company: string
  address_1: string
  address_2: string
  city: string
  state: string
  postcode: string
  country: string
  phone: string
}

export type BillingAddress = ShippingAddress & { email: string }

export type CartItem = {
  variation: {
    value: string
    attribute: string
  }[]
  image?: Image
  key: string
  id: number
  quantity: number
  quantityMax: number
  title: string
  price: number
  regularPrice?: number
  priceTotal: number
}

export type Coupon = {
  code: string
  price: number
}

export type Cart = {
  items: CartItem[]
  prices: {
    totalItems: number
    totalTax: number
    totalShipping: number
    totalPrice: number
  }
  paymentMethods: string[]
  coupons: Coupon[]
  itemsCount: number
  shipping_address: ShippingAddress
  billing_address: BillingAddress
}

export type CheckoutResult = {
  order_id: number
  status: string
  order_key: string
  customer_note: string
  customer_id: number
  shipping_address: ShippingAddress
  billing_address: BillingAddress
  payment_method: string
  payment_result: {
    payment_status: string
    payment_details: unknown[]
    redirect_url: string
  }
}
