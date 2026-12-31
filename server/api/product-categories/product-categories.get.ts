import { ProductCategoriesSchema } from '~~/server/schemas/ProductCategorySchema'

export default defineEventHandler(async (): Promise<MenuItemWithChildren[]> => {
  const url = getUrl({
    type: 'products/categories',
    fields: ['name', 'slug', 'parent', 'menu_order'],
    pageSize: 99,
    isCommerce: true,
  })

  return parseData(await $fetch(url), ProductCategoriesSchema)
})
