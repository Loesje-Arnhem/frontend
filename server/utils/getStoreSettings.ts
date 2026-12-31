export const getStoreSettings = async (type: 'data/countries' | 'shipping/zones' | 'payment_gateways') => {
  const { woocommerce } = useRuntimeConfig()
  const url = getUrl({ api: 'woocommerceRest', type })
  const credentials = btoa(`${woocommerce.consumerKey}:${woocommerce.consumerSecret}`)

  return $fetch(url, {
    headers: { Authorization: `Basic ${credentials}` },
  }).catch(() => {
    throw createError({ statusCode: 502, statusMessage: 'Store settings unavailable' })
  })
}
