export type PosterTag = {
  id: number
  slug: string
  title: string
  type: 'subject' | 'source'
}

export type PosterTaxonomies = {
  sources: PosterTag[]
  subjects: PosterTag[]
}

export type PosterSearchResult = {
  id: number
  slug: string
  title: string
}

export type PosterListItem = PosterSearchResult & {
  featuredImage?: Image
  date?: string
  subjects?: PosterTag[]
  enclosure?: FeedEnclosure
}

export type Poster = PosterSearchResult & PosterTaxonomies & {
  date?: string
  featuredImage?: Image
  pdf?: string
  relatedProducts?: RelatedProducts
}

export type PosterList = {
  items: PosterListItem[]
  hasNextPage: boolean
}

export type PosterTotal = {
  total: number
}
