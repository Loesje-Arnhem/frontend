import { z } from 'zod'

const format = `Use actual values in Markdown. Omit missing fields and use the title for empty alt text.

### [title](link)

![featuredImage.alt](featuredImage.src)

Formatted publication date`

const posterFormat = `${format}
Subjects and sources

[Download PDF](pdf)`

const postFormat = `${format}

Plain-text excerpt or article content without HTML`

const page = z.int().positive().optional().describe('Page number, starting at 1. Follow hasNextPage to continue.')
const slug = z.string().trim().min(1)
const image = z.object({ src: z.string(), alt: z.string() })
const item = z.object({
  title: z.string(),
  featuredImage: image.optional(),
})
const poster = item.extend({ slug })
const post = item.extend({ date: z.string() })
const list = <T extends z.ZodType>(schema: T) => z.object({
  items: z.array(schema),
  hasNextPage: z.boolean(),
})
const posters = list(poster)
const posts = list(post.extend({ slug, excerpt: z.string() }))
const tags = z.array(z.object({ title: z.string() }))
const posterDetail = poster.extend({
  date: z.string().optional(),
  subjects: tags,
  sources: tags,
  pdf: z.string().optional(),
})
const postDetail = post.extend({ content: z.string() })

export default () => {
  const { baseUrl } = useAppConfig()
  const posterLink = (slug: string) => `${baseUrl}/posters/${slug}`
  const postLink = (slug: string) => `${baseUrl}/over-loesje/nieuws/${slug}`

  useAgentTool(defineAgentTool({
    name: 'get_daily_poster',
    description: `Get today's Loesje poster in the visitor's local time. If featuredImage is null, report that no daily poster is available.
${format}`,
    annotations: { readOnlyHint: true },
    input: z.strictObject({}),
    execute: async (_, { signal }) => {
      const date = getDailyPosterDate()
      const response = await $fetch.raw('/api/posters/daily-poster', { query: { date }, signal })
      const featuredImage = response.status === 204 ? null : image.parse(response._data)
      return {
        title: featuredImage?.alt || 'Dagelijkse poster',
        link: `${baseUrl}/dagelijkse-poster`,
        date,
        featuredImage,
      }
    },
  }))

  useAgentTool(defineAgentTool({
    name: 'get_posters',
    description: `Browse or search the Loesje poster archive. Pass a result's slug to get_poster for details and a PDF when available.
${posterFormat}`,
    annotations: { readOnlyHint: true },
    input: z.strictObject({
      search: z.string().trim().min(1).optional().describe('Text to search for in posters.'),
      page,
    }),
    execute: async (query, { signal }) => {
      const { items, hasNextPage } = posters.parse(await $fetch('/api/posters/posters', { query, signal }))
      return { items: items.map(item => ({ ...item, link: posterLink(item.slug) })), hasNextPage }
    },
  }))

  useAgentTool(defineAgentTool({
    name: 'get_poster',
    description: `Read a Loesje poster, including available subjects, sources and PDF.
${posterFormat}`,
    annotations: { readOnlyHint: true },
    input: z.strictObject({ slug: slug.describe('Poster slug from get_posters.') }),
    execute: async (query, { signal }) => {
      const result = posterDetail.parse(await $fetch('/api/posters/poster', { query, signal }))
      return { ...result, link: posterLink(result.slug) }
    },
  }))

  useAgentTool(defineAgentTool({
    name: 'get_posts',
    description: `Browse Loesje news. Pass a result's slug to get_post to read the full article.
${postFormat}`,
    annotations: { readOnlyHint: true },
    input: z.strictObject({ page }),
    execute: async (query, { signal }) => {
      const { items, hasNextPage } = posts.parse(await $fetch('/api/posts/posts', { query, signal }))
      return { items: items.map(item => ({ ...item, link: postLink(item.slug) })), hasNextPage }
    },
  }))

  useAgentTool(defineAgentTool({
    name: 'get_post',
    description: `Read a full Loesje news article.
${postFormat}`,
    annotations: { readOnlyHint: true },
    input: z.strictObject({ slug: slug.describe('News article slug from get_posts.') }),
    execute: async (query, { signal }) => {
      const result = postDetail.parse(await $fetch('/api/posts/post', { query, signal }))
      return { ...result, slug: query.slug, link: postLink(query.slug) }
    },
  }))
}
