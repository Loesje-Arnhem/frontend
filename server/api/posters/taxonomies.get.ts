export default defineEventHandler(async (): Promise<PosterTaxonomies> => {
  const [sources, subjects] = await Promise.all([
    $fetch('/api/posters/tags/sources'),
    $fetch('/api/posters/tags/subjects'),
  ])

  return { sources, subjects }
})
