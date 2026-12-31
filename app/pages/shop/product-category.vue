<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: {
      nl: '/winkeltje/categorie/[category]/[[subcategory]]',
    },
  },
  middleware: ['cart'],
})

const route = useRoute()

const slug = route.params.subcategory?.toString() || route.params.category.toString()
const { data, error } = await useFetch('/api/product-categories/product-category', {
  query: { slug },
})

if (error.value || !data.value) {
  throw createError({
    statusCode: error.value?.statusCode ?? 404,
    statusMessage: error.value?.statusMessage ?? 'Page not found',
    fatal: true,
  })
}

useMeta({
  title: data.value.title,
})
</script>

<template>
  <shop-wrapper v-if="data">
    <div>
      <h1 v-html="data.title" />
      <p
        v-if="data.content"
        v-html="data.content"
      />
    </div>

    <product-list :category-id="data.id" />
  </shop-wrapper>
</template>
