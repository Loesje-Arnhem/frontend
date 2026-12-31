import { postersSitemap } from '~~/server/data/postersSitemap'

export default defineSitemapEventHandler(async (): Promise<SitemapEntry[]> => {
  const recent = await createSitemap('posters')
  const entries = new Map<string, SitemapEntry>()
  for (const item of [...recent, ...postersSitemap]) {
    const key = item.loc.replace(/\/$/, '')
    if (!entries.has(key)) {
      entries.set(key, item)
    }
  }
  return [...entries.values()]
})
