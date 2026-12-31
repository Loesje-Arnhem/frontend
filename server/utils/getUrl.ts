type WordPressQuery = {
  fields: string[]
  type: string
  id?: string
  slug?: string
  page?: number
  image?: boolean
  include?: string
  exclude?: string
  subjectIds?: string
  sourceIds?: string
  pageSize?: number
  search?: string
  parent?: number
  productCategory?: string
  featured?: boolean
  categoryId?: string
  isCommerce?: boolean
  date?: string
  dateBefore?: string
  dateAfter?: string
}

type ApiEndpoint
  = | { api: 'store', type: 'cart' | 'checkout' | `cart/${string}` }
    | { api: 'woocommerce', type: 'data/countries' | 'shipping/zones' | 'payment_gateways' }
    | { api: 'loesje', type: 'menu' | 'v1/header' }

export default (request: WordPressQuery | ApiEndpoint) => {
  const { apiUrl, woocommerceApiUrl, wpUrl } = useAppConfig()
  if ('api' in request) {
    if (request.api === 'store') {
      return `${woocommerceApiUrl}${request.type}`
    }
    if (request.api === 'woocommerce') {
      return `${wpUrl}/wp-json/wc/v3/${request.type}`
    }
    const base = request.type === 'v1/header' ? useRuntimeConfig().public.apiUrl : wpUrl
    return `${base.replace(/\/$/, '')}/wp-json/loesje/${request.type}`
  }

  const {
    type,
    id,
    slug,
    page,
    image,
    subjectIds,
    sourceIds,
    include,
    exclude,
    pageSize,
    search,
    parent,
    productCategory,
    featured = false,
    categoryId,
    isCommerce = false,
    date,
    dateBefore,
    dateAfter,
  } = request
  const fields = [...request.fields]
  let baseUrl = `${apiUrl}${type}/`
  if (id) {
    baseUrl = `${baseUrl}${id}`
  }
  else if (isCommerce) {
    baseUrl = `${woocommerceApiUrl}${type}/`
  }

  const url = new URL(baseUrl)
  if (image) {
    url.searchParams.set('_embed', 'true')
    fields.push('_links')
    fields.push('_embedded')
    fields.push('wp:featuredmedia')
  }
  const allFields = ['id', ...fields]
  url.searchParams.set('status', 'publish')
  url.searchParams.set('_fields', allFields.join(','))
  if (fields.includes('acf')) {
    url.searchParams.set('acf_format', 'standard')
  }
  if (slug) {
    url.searchParams.set('slug', slug)
  }
  if (subjectIds) {
    url.searchParams.set('subjects', subjectIds)
  }
  if (sourceIds) {
    url.searchParams.set('sources', sourceIds)
  }
  if (search) {
    url.searchParams.set('search', search)
  }
  if (parent) {
    url.searchParams.set('parent', parent.toString())
  }
  if (exclude) {
    url.searchParams.set('exclude', exclude)
  }
  if (include) {
    url.searchParams.set('include', include)
  }
  if (page) {
    url.searchParams.set('page', page.toString())
  }
  if (date) {
    url.searchParams.set('date', date)
  }
  if (dateBefore) {
    url.searchParams.set('date_before', dateBefore)
  }
  if (dateAfter) {
    url.searchParams.set('date_after', dateAfter)
  }
  if (pageSize) {
    url.searchParams.set('per_page', pageSize.toString())
  }

  if (productCategory) {
    url.searchParams.set('category', productCategory.toString())
  }

  if (type === 'products') {
    url.searchParams.set('orderby', 'menu_order')
    url.searchParams.set('order', 'asc')
    url.searchParams.set('stock_status', 'instock')
  }

  if (featured) {
    url.searchParams.set('featured', 'true')
  }

  if (categoryId) {
    url.searchParams.set('category', categoryId)
  }
  return url.toString()
}
