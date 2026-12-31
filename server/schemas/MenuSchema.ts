import { z } from 'zod'

const menuItem = z.object({
  ID: z.number(),
  menu_item_parent: z.string(),
  url: z.string(),
  title: z.string(),
})

export const MenuSchema: z.ZodType<MenuItemWithChildren[]> = z.array(menuItem).transform((items) => {
  const { wpUrl } = useAppConfig()
  const mapItem = (item: z.output<typeof menuItem>) => ({
    id: item.ID,
    title: item.title,
    url: item.url.replace(wpUrl, ''),
  })

  return items.filter(item => item.menu_item_parent === '0').map(parent => ({
    ...mapItem(parent),
    children: items.filter(item => item.menu_item_parent === String(parent.ID)).map(mapItem),
  }))
})
