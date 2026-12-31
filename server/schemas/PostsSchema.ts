import { z } from 'zod'
import { postFields, postMedia, rendered } from './PostSchema'

const listItem = z.object({
  ...postFields,
  slug: z.string(),
  excerpt: rendered,
})

export const PostsSchema = z.object({
  totalPages: z.string().regex(/^\d+$/).pipe(z.coerce.number<string>().int().nonnegative()),
  items: z.array(listItem),
})

const feedItem = listItem.extend({
  ...postMedia,
  content: rendered,
}).transform(({ 'wp:featuredmedia': media, _embedded, ...item }) => {
  const images = media ?? _embedded?.['wp:featuredmedia']
  const image = images?.[0]?.media_details?.sizes?.medium_large
  return {
    ...item,
    featuredImage: getFeaturedImage(images, item.title),
    enclosure: image && {
      url: image.source_url,
      type: image.mime_type,
      size: image.filesize,
    },
  }
})

export const FeedPostsSchema = PostsSchema.extend({
  items: z.array(feedItem),
})
