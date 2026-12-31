import { z } from 'zod'

const link = z.url().or(z.literal('')).optional()

export const HeaderSchema = z.object({
  title: z.string(),
  text: z.string(),
  btn: z.object({
    header_btn_link: link,
    header_btn_url: link,
    header_btn_label: z.string(),
  }).transform((button) => {
    const url = button.header_btn_url || button.header_btn_link
    return url ? { link: url, label: button.header_btn_label } : undefined
  }),
})
