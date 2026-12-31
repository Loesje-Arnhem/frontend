import { z } from 'zod'

const category = z.object({
  id: z.number().int().positive(),
  slug: z.string(),
  name: z.string(),
})

const menuItem = (item: z.output<typeof category>): MenuItem => ({
  id: item.id,
  title: item.name,
  url: item.slug,
})

export const ProductCategoriesSchema: z.ZodType<MenuItemWithChildren[]> = z.array(category.extend({
  parent: z.number().int().nonnegative(),
  menu_order: z.number().default(0),
})).transform((items) => {
  items.sort((a, b) => a.menu_order - b.menu_order)
  return items.filter(item => item.parent === 0).map(parent => ({
    ...menuItem(parent),
    children: items.filter(item => item.parent === parent.id).map(menuItem),
  }))
})

export const productCategorySchema = (slug: string) =>
  z.array(category.extend({ description: z.string() })).transform((items): ProductCategory | undefined => {
    const item = items.find(category => category.slug === slug)
    return item && { id: item.id, title: item.name, content: item.description }
  })
