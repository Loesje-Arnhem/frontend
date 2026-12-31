import { MenuSchema } from '~~/server/schemas/MenuSchema'

export default defineEventHandler(async (): Promise<MenuItemWithChildren[]> => {
  const { wpUrl } = useAppConfig()
  const { includeShop } = useRuntimeConfig().public
  const shopUrl = includeShop ? '' : wpUrl
  const url = getUrl({ api: 'loesje', type: 'menu' })
  const [menu, categories] = await Promise.all([
    $fetch(url),
    $fetch('/api/product-categories/product-categories'),
  ])

  return [
    { title: 'Home', id: 1, url: '/' },
    { title: 'Posters', id: 2, url: '/posters/' },
    ...parseData(menu, MenuSchema),
    {
      title: 'Winkeltje',
      id: 3,
      url: `${shopUrl}/winkeltje/`,
      external: !includeShop,
      children: categories.map(item => ({
        id: item.id,
        title: item.title,
        url: `${shopUrl}/winkeltje/categorie/${item.url}/`,
        external: !includeShop,
      })),
    },
  ]
})
