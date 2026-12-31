export const getWordPressUrl = () => {
  const url = useRuntimeConfig().public.apiUrl.replace(/\/+$/, '')
  if (!url) {
    throw new Error('NUXT_PUBLIC_API_URL is required')
  }
  return url
}
