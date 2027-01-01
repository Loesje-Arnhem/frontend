import RSS from 'rss'

export default defineEventHandler(async () => {
  const { baseUrl, rssHead } = useAppConfig()

  const feed = new RSS({
    ...rssHead,
    site_url: baseUrl,
    image_url: `${baseUrl}/icons/logo.svg`,
    title: 'Loesje - Posters',
    feed_url: `${baseUrl}/rss/posters`,
    description: `
      Loesje's posters vind je overal. Met haar positief-kritische teksten
      wil ze de wereld beter en mooier maken. Dat moet je niet overlaten aan
      bazen, politici of ouders. Door haar posters op straat en online te
      verspreiden, geeft Loesje de wereld een zetje in de goede richting.`,
  })

  const { items } = await $fetch('/api/posters/posters', {
    query: { view: 'feed', pageSize: 20 },
  })

  items.forEach((item) => {
    if (!item.featuredImage || !item.date) {
      return
    }

    const link = `${baseUrl}/posters/${item.slug}`
    feed.item({
      title: item.title,
      date: item.date,
      url: link,
      guid: link,
      author: 'Loesje',
      description: item.title,
      enclosure: item.enclosure,
      categories: item.subjects?.map(subject => subject.title),
    })
  })

  return feed.xml({ indent: true })
})
