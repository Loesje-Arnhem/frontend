import z from 'zod'

export const headerSchema = z.object({
  title: z.string(),
  text: z.string(),
  btn: z.object({
    header_btn_link: z.preprocess(val => val !== '' ? val : undefined, z.url().optional()),
    header_btn_url: z.preprocess(val => val !== '' ? val : undefined, z.url().optional()),
    header_btn_label: z.string(),
  }).transform((val) => {
    if (val.header_btn_url || val.header_btn_link) {
      return {
        link: val.header_btn_url ?? val.header_btn_link,
        label: val.header_btn_label,
      }
    }
    else {
      return undefined
    }
  }),
})
