import type { z } from 'zod'
import type { FeaturedImageSchema } from '~~/server/schemas/FeaturedImageSchema'

export default (
  featuredImage: z.output<typeof FeaturedImageSchema>[] | undefined,
  title?: string,
) => {
  const image = featuredImage?.[0]
  if (!image || image.code || !image.media_details?.sizes || !image.source_url) {
    return undefined
  }

  const srcSet = Object.values(image.media_details.sizes).map((size) => {
    return `${size.source_url} ${size.width}w`
  })

  let alt = ''
  if (title) {
    alt = title
  }
  else if (image.alt_text) {
    alt = image.alt_text
  }

  const result: Image = {
    alt,
    width: image.media_details.width,
    height: image.media_details.height,
    src: image.source_url,
    srcSet: srcSet.join(','),
  }
  return result
}
