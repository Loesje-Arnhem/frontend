import { headerSchema } from '~~/server/schemas/HeaderSchema'

export default defineEventHandler(async () => {
  const config = useRuntimeConfig()
  const response = await $fetch(
    '/wp-json/loesje/v1/header',
    {
      baseURL: config.public.apiUrl,
    })
  return parseData(response, headerSchema)
})
