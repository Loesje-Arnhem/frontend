import { FeedPostsSchema } from '~~/server/schemas/PostsSchema'

export default defineEventHandler(async (): Promise<PostList> => {
  const url = getUrl({
    type: 'posts',
    fields: ['title', 'excerpt', 'date', 'slug', 'content'],
    image: true,
    page: 1,
    pageSize: 20,
  })

  const response = await $fetch.raw(url)
  const { items, totalPages } = parseData({
    items: response._data,
    totalPages: response.headers.get('X-WP-TotalPages'),
  }, FeedPostsSchema)

  return { items, hasNextPage: 1 < totalPages }
})
