import { PaymentGatewaysSchema } from '~~/server/schemas/PaymentGatewaysSchema'

export default defineEventHandler(async (): Promise<PaymentGateway[]> => {
  return parseData(await getStoreSettings('payment_gateways'), PaymentGatewaysSchema)
})
