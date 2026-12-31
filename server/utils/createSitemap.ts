import { sitemapSchema } from '~~/server/schemas/SitemapSchema'

export const createSitemap = async (
  type: 'posts' | 'pages' | 'product' | 'product_cat' | 'posters',
): Promise<SitemapEntry[]> => {
  const schema = sitemapSchema(type === 'posts' ? '/over-loesje/nieuws/' : '/')
  const fetchPage = async (page: number) => {
    const url = getUrl({
      type,
      fields: ['link', 'modified'],
      pageSize: 99,
      page,
      image: type !== 'posters',
      dateAfter: type === 'posters' ? '2024-01-01' : undefined,
    })
    const response = await $fetch.raw(url)
    return parseData({
      items: response._data,
      totalPages: response.headers.get('X-WP-TotalPages'),
    }, schema)
  }

  const { items, totalPages } = await fetchPage(1)
  const batchSize = 3
  for (let page = 2; page <= totalPages; page += batchSize) {
    const length = Math.min(batchSize, totalPages - page + 1)
    const batch = await Promise.all(Array.from({ length }, (_, index) => fetchPage(page + index)))
    for (const result of batch) {
      items.push(...result.items)
    }
  }
  return items
}
