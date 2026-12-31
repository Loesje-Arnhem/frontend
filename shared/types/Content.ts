export type Image = {
  srcSet: string
  src: string
  alt: string
  width?: number
  height?: number
}

export type RelatedPosters = {
  subjects: number[]
  search: string | null
  posterIds: number[]
  title: string | null
}

export type RelatedProducts = {
  productIds: number[]
  title?: string
}

export type FeedEnclosure = {
  url: string
  type?: string
  size?: number
}
