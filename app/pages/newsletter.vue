<script lang="ts" setup>
definePageMeta({
  i18n: {
    paths: {
      nl: '/doe-mee/blijf-op-hoogte',
    },
  },
})
const { pageIds } = useAppConfig()

const { data } = await useFetch('/api/pages/details', {
  params: {
    id: pageIds.newsletter,
  },
})

if (!data.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
  })
}

useMeta({
  title: data.value.title,
  description: data.value.description,
})
</script>

<template>
  <div v-if="data">
    <app-content
      :title="data.title"
      :content="data.content"
      :video="data.youtubeId"
    />
    <center-wrapper size="md">
      <form-newsletter class="newsletter" />
    </center-wrapper>
    <related-products-section
      v-if="data.relatedProducts"
      :title="data.relatedProducts.title"
      :product-ids="data.relatedProducts.productIds"
    />
    <related-posters-section
      :poster-ids="data.relatedPosters.posterIds"
      :search="data.relatedPosters.search"
      :subjects="data.relatedPosters.subjects"
      :title="data.relatedPosters.title"
    />
  </div>
</template>

<style lang="css" scoped>
.newsletter {
  max-inline-size: var(--container-width-sm);
  margin-block-end: 4em;
}
</style>
