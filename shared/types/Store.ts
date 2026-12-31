export type Country = { code: string, name: string }

export type PaymentGateway = {
  id: string
  title: string
  description?: string | boolean
  order: string | number
  enabled: boolean
}

export type AddressLookup = { street: string, city: string }

export type FormSuccess = 1
