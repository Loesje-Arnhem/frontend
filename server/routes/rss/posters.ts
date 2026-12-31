import RSS from 'rss'

export default defineEventHandler(async () => {
  const { rssHead } = useAppConfig()

  const feed = new RSS({
    ...rssHead,
    title: 'Loesje - Posters',
    feed_url: 'https://www.loesje.nl/rss/posters',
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

    const link = `https://www.loesje.nl/posters/${item.slug}`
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
