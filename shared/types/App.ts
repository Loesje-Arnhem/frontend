export type AppPosterList = {
  items: (PosterSearchResult & { featuredImage?: Image, subjectIds: number[] })[]
  hasNextPage: boolean
}

export type SitemapEntry = {
  loc: string
  modified?: Date
  images?: { loc: string, title: string, caption: string }[]
}
