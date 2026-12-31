import { z } from 'zod'

export const CountriesSchema: z.ZodType<Country[]> = z.object({
  countries: z.array(z.object({ code: z.string(), name: z.string() })),
  zones: z.array(z.object({ name: z.string(), order: z.number() })),
}).transform(({ countries, zones }) => {
  const byName = new Map(countries.map(country => [country.name, country]))
  return zones.sort((a, b) => a.order - b.order).flatMap((zone) => {
    const country = byName.get(zone.name)
    return country ? [country] : []
  })
})
