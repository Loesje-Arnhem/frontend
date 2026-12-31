import RSS from 'rss'

export default defineEventHandler(async () => {
  const { rssHead } = useAppConfig()

  const feed = new RSS({
    ...rssHead,
    title: 'Loesje - Nieuws',
    feed_url: 'https://www.loesje.nl/rss/posts',
    description: `
      Loesje's posters vind je overal. Met haar positief-kritische teksten
      wil ze de wereld beter en mooier maken. Dat moet je niet overlaten aan
      bazen, politici of ouders. Door haar posters op straat en online te
      verspreiden, geeft Loesje de wereld een zetje in de goede richting.`,
  })

  const { items } = await $fetch('/api/posts/posts', {
    query: { view: 'feed', pageSize: 20 },
  })

  items.forEach((item) => {
    if (!item.featuredImage) {
      return
    }

    const link = `https://www.loesje.nl/over-loesje/nieuws/${item.slug}`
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
