import { z } from 'zod'
import { AddressSchema } from '~~/server/schemas/AddressSchema'

const querySchema = z.object({
  postcode: z.string().trim().regex(/^\d{4} ?[a-z]{2}$/i).transform(value => value.replace(' ', '').toUpperCase()),
  houseNumber: z.string().regex(/^\d+$/),
  houseNumberSuffix: z.string().trim().regex(/^[\p{L}\d -]*$/u).default(''),
})

const errorSchema = z.object({
  statusCode: z.number().int().min(400).max(599),
  data: z.object({ exceptionId: z.string() }),
})

export default defineEventHandler(async (event): Promise<AddressLookup> => {
  const { postcode, houseNumber, houseNumberSuffix } = await getValidatedQuery(event, querySchema.parse)
  const { key, secret } = useRuntimeConfig().postcode.api
  const url = `https://api.postcode.eu/nl/v1/addresses/postcode/${postcode}/${houseNumber}/${encodeURIComponent(houseNumberSuffix)}`
  const response = await $fetch(url, {
    headers: { Authorization: `Basic ${btoa(`${key}:${secret}`)}` },
  }).catch((error) => {
    const { data } = errorSchema.safeParse(error)
    const missing = data?.data.exceptionId === 'PostcodeNl_Service_PostcodeAddress_AddressNotFoundException'
    throw createError({
      statusCode: data?.statusCode ?? 502,
      data: { message: missing ? 'addressNotFound' : 'formError' },
    })
  })

  return parseData(response, AddressSchema)
})
