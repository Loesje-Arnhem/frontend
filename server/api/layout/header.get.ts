import { HeaderSchema } from '~~/server/schemas/HeaderSchema'

export default defineEventHandler(async (): Promise<SiteHeader> => {
  const url = getUrl({ api: 'loesje', type: 'v1/header' })
  return parseData(await $fetch(url), HeaderSchema)
})
