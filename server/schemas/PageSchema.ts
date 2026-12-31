import { z } from 'zod'
import { contentFields, detailSchema, mapContent, rendered, titleFields } from './ContentFields'

export const PageSchema: z.ZodType<Page> = detailSchema.extend({
  parent: z.number().int().nonnegative(),
  acf: contentFields.extend({
    clubcollect_path: z.string().nullish(),
    clubcollect_title: z.string().nullish(),
    clubcollect_btn: z.string().nullish(),
  }),
}).transform((item) => {
  const { clubcollect_path, clubcollect_title, clubcollect_btn } = item.acf
  return {
    ...mapContent(item),
    parentId: item.parent || item.id,
    clubCollect: clubcollect_path
      ? { path: clubcollect_path, title: clubcollect_title ?? '', btn: clubcollect_btn ?? '' }
      : undefined,
  }
})

export const PageBySlugSchema = z.array(PageSchema).transform(([page]) => page)

export const RelatedPagesSchema: z.ZodType<RelatedPage[]> = z.array(z.object({
  ...titleFields,
  excerpt: rendered,
  link: z.string(),
})).transform((pages) => {
  const { wpUrl } = useAppConfig()
  return pages.map(({ link, ...page }) => ({ ...page, uri: link.replace(wpUrl, '') }))
})
