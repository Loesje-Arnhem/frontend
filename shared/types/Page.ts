export type Page = {
  id: number
  title: string
  parentId: number
  content: string
  description: string
  seo?: { metaDesc?: string }
  youtubeId?: string
  featuredImage?: Image
  relatedPosters: RelatedPosters
  relatedProducts?: RelatedProducts
  clubCollect?: ClubCollect
}

export type RelatedPage = {
  id: number
  title: string
  excerpt: string
  uri: string
}
