<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: {
      nl: '/winkeltje/winkelwagen',
    },
  },
  middleware: ['cart'],
})

const { pageIds } = useAppConfig()

const { data } = await useFetch('/api/pages/details', {
  query: { id: pageIds.cart },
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
  <center-wrapper v-if="data">
    <shop-header />
    <h1>{{ data.title }}</h1>
    <cart-list />
  </center-wrapper>
</template>
