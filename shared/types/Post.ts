export type Post = {
  id: number
  title: string
  date: string
  content: string
  description: string
  seo?: { metaDesc?: string }
  youtubeId?: string
  featuredImage?: FeaturedImage
  relatedPosters: RelatedPosters
  relatedProducts?: RelatedProducts
}

export type PostListItem = {
  id: number
  title: string
  slug: string
  date: string
  excerpt: string
}

export type PostList = {
  hasNextPage: boolean
  items: PostListItem[]
}
