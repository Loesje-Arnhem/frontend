<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: {
      nl: '/',
    },
  },
})

const { pageIds } = useAppConfig()

const { data } = await useFetch('/api/pages/details', {
  params: {
    id: pageIds.home,
  },
})

if (!data.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
  })
}

const { t } = useI18n()

useMeta({
  title: t('stayStuck'),
  description: data.value.description,
})
</script>

<template>
  <div>
    <h1
      v-if="data"
      class="sr-only"
    >
      {{ data.title }}
    </h1>

    <latest-posts-section />
    <related-posters-section
      v-if="data"
      :poster-ids="data.relatedPosters.posterIds"
      :search="data.relatedPosters.search"
      :subjects="data.relatedPosters.subjects"
      :title="data.relatedPosters.title"
    />
    <app-stores-section />
    <related-products-section
      v-if="data?.relatedProducts"
      :title="data.relatedProducts.title"
      :product-ids="data.relatedProducts.productIds"
    />
  </div>
</template>
