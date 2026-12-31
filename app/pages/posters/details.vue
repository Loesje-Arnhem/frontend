<script lang="ts" setup>
defineI18nRoute({
  paths: {
    nl: '/posters/[slug]',
  },
})

const route = useRoute()

const slug = route.params.slug.toString()
const { data, error } = await useFetch('/api/posters/poster', {
  key: `poster-${slug}`,
  query: { slug },
})

if (error.value || !data.value) {
  throw createError({
    statusCode: error.value?.statusCode ?? 404,
    statusMessage: error.value?.statusMessage ?? 'Poster not found',
    fatal: true,
  })
}

useMeta({
  title: data.value.title,
  description: data.value.title,
  image: data.value.featuredImage,
})

useSchemaOrg(
  defineArticle({
    datePublished: data.value.date,
    headline: data.value.title,
  }),
)
</script>

<template>
  <div v-if="data">
    <center-wrapper>
      <poster-details :poster="data" />
    </center-wrapper>
    <related-products-section
      v-if="data.relatedProducts"
      :title="data.relatedProducts.title"
      :product-ids="data.relatedProducts.productIds"
    />
    <posters-overview-section
      :exclude="data.id"
      :subject-ids="data.subjects.map((subject) => subject.id)"
      :title="$t('relatedPosters')"
    />
  </div>
</template>
