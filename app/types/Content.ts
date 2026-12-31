export type IBase = {
  id: number
  title: string
}

export type IProductListItem = IBase & {
  url: string
  slug: string
  price?: number
  regularPrice?: number
  externalUrl: string | null
  image?: Image
}

export type IProduct = IBase & {
  price?: number
  regularPrice?: number
  excerpt: string
  description: string
  images: Image[]
  relatedProductIds: number[]
  attributes: {
    taxonomy: string
    id: number
    name: string
    terms: {
      slug: string
      name: string
    }[]
  }[]
}

export type IProductCategory = IBase & {
  content: string
}
