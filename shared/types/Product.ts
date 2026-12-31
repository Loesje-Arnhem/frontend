type ProductBase = {
  id: number
  title: string
}

export type ProductListItem = ProductBase & {
  url: string
  slug: string
  price: number
  regularPrice?: number
  externalUrl: string | null
  image?: Image
}

export type Product = ProductBase & {
  price: number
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

export type ProductCategory = ProductBase & {
  content: string
}
