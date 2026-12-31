import z from 'zod'

export const parseData = <T extends z.ZodType>(data: unknown, schema: T) => {
  const parsed = z.safeParse(schema, data)

  if (!parsed.success) {
    throw createError({
      statusText: z.prettifyError(parsed.error),
    })
  }

  return parsed.data
}
