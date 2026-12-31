import { z } from 'zod'
import { WorkshopStatusSchema } from '~~/server/schemas/FormSchema'

const required = z.string().trim().min(1)
const count = z.union([z.int(), z.string().regex(/^\d+$/).transform(Number)])
const bodySchema = z.object({
  name: required,
  companyName: required,
  address: required,
  zipcode: required,
  city: required,
  phoneNumber: required,
  email: z.email(),
  motivation: z.string().optional(),
  date: z.iso.date(),
  time: z.iso.time({ precision: -1 }),
  totalAttendees: count.pipe(z.int().min(4).max(16)),
  location: required,
  totalWorkshops: count.pipe(z.int().positive()),
  theme: z.string().optional(),
})

export default defineEventHandler(async (event): Promise<FormSuccess> => {
  const body = await readValidatedBody(event, bodySchema.parse)
  const [hours, minutes] = body.time.split(':')
  const formattedDate = new Intl.DateTimeFormat('nl-NL', {
    dateStyle: 'full',
    timeZone: 'Europe/Amsterdam',
  }).format(new Date(body.date))
  const response = await $fetch.raw('https://derobotvan.loesje.nl/workshopaanvragen.php', {
    method: 'POST',
    body: {
      naam: body.name,
      org: body.companyName,
      address: body.address,
      cpostcode: body.zipcode,
      ctown: body.city,
      tel: body.phoneNumber,
      email: body.email,
      motivatie: body.motivation,
      wsdate: formattedDate,
      wsstarttimeh: hours,
      wsstarttimem: minutes,
      countparticipants: body.totalAttendees,
      wslocation: body.location,
      countworkshops: body.totalWorkshops,
      schrijfthema: body.theme,
      akkoord: 'jsononly',
    },
  }).catch(() => {
    throw createError({ statusCode: 502, data: { message: 'formError' } })
  })

  return parseData(response.status, WorkshopStatusSchema)
})
