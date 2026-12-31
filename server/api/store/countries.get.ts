import { CountriesSchema } from '~~/server/schemas/CountriesSchema'

export default defineEventHandler(async (): Promise<Country[]> => {
  const [countries, zones] = await Promise.all([
    getStoreSettings('data/countries'),
    getStoreSettings('shipping/zones'),
  ])

  return parseData({ countries, zones }, CountriesSchema)
})
