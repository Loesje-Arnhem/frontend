import { z } from 'zod'

const paramsSchema = z.object({
  type: z.enum(['pages', 'posts', 'product', 'product_cat']),
})

export default defineSitemapEventHandler(async (event): Promise<SitemapEntry[]> => {
  const { type } = await getValidatedRouterParams(event, paramsSchema.parse)
  return createSitemap(type)
})
