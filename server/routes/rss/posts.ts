import RSS from 'rss'

export default defineEventHandler(async () => {
  const { baseUrl, description, rssHead, title } = useAppConfig()

  const feed = new RSS({
    ...rssHead,
    site_url: baseUrl,
    image_url: `${baseUrl}/icons/logo.svg`,
    title: `${title} - Nieuws`,
    feed_url: `${baseUrl}/rss/posts`,
    description,
  })

  const { items } = await $fetch('/api/posts/posts', {
    query: { view: 'feed', pageSize: 20 },
  })

  items.forEach((item) => {
    if (!item.featuredImage) {
      return
    }

    const link = `${baseUrl}/over-loesje/nieuws/${item.slug}`
    feed.item({
      title: item.title,
      description: item.content ?? item.excerpt,
      date: item.date,
      url: link,
      guid: link,
      author: 'Loesje',
      enclosure: item.enclosure,
    })
  })
  return feed.xml({ indent: true })
})
