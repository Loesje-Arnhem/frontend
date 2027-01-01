import { z } from 'zod'
import { feedEnclosure, mediaFields, rendered, titleFields, totalPages } from './ContentFields'

const listItem = z.object({
  ...titleFields,
  date: z.string(),
  slug: z.string(),
  excerpt: rendered,
})

export const PostsSchema = z.object({
  totalPages,
  items: z.array(listItem),
})

const feedItem = listItem.extend({
  ...mediaFields,
  content: rendered.optional(),
}).transform(({ 'wp:featuredmedia': media, _embedded, ...item }) => {
  const images = media ?? _embedded?.['wp:featuredmedia']
  return {
    ...item,
    featuredImage: getFeaturedImage(images, item.title),
    enclosure: feedEnclosure(images),
  }
})

export const FeedPostsSchema = PostsSchema.extend({
  items: z.array(feedItem),
})
