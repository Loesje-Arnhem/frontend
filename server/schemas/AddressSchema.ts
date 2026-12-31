import { z } from 'zod'

export const AddressSchema = z.object({ street: z.string(), city: z.string() })
