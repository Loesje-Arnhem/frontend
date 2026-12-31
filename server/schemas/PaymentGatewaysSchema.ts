import { z } from 'zod'

const gateway = z.object({
  id: z.string(),
  title: z.string().nullable(),
  method_title: z.string().optional(),
  description: z.union([z.string(), z.boolean()]).nullish(),
  order: z.union([z.string().regex(/^\d+$/), z.number()]).transform(order => Number(order) === 0 ? 99 : order),
  enabled: z.boolean(),
}).transform(({ title, method_title, description, ...item }): PaymentGateway => ({
  ...item,
  title: title || method_title || item.id,
  description: description ?? undefined,
}))

export const PaymentGatewaysSchema = z.array(gateway).transform(items =>
  items.filter(item => item.enabled).sort((a, b) => Number(a.order) - Number(b.order)),
)
