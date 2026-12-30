import type { PostFields } from '../schemas/PostSchema'

export default (page: {
  acf: Pick<PostFields, 'related_posters_search' | 'related_posters_subjects' | 'related_posters_title' | 'related_posters_posters'>
}) => {
  const {
    related_posters_search,
    related_posters_subjects,
    related_posters_title,
    related_posters_posters,
  } = page.acf
  let posterIds: number[] = []
  if (related_posters_posters) {
    posterIds = related_posters_posters.map(poster => poster.poster.ID)
  }

  const relatedPosters: RelatedPosters = {
    title: related_posters_search || null,
    search: related_posters_title || null,
    subjects: related_posters_subjects || [],
    posterIds,
  }
  return relatedPosters
}
