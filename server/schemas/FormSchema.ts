import { z } from 'zod'

export const NewsletterSchema = z.object({
  id: z.string().min(1),
  email_address: z.email(),
}).transform((): FormSuccess => 1)

// The workshop service has no documented response body.
export const WorkshopStatusSchema = z.int().min(200).max(299).transform((): FormSuccess => 1)
