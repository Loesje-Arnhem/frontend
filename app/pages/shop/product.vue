<script lang="ts" setup>
definePageMeta({
  i18n: {
    paths: {
      nl: '/winkeltje/[slug]',
    },
  },
  middleware: ['cart'],
})

const route = useRoute()

const slug = route.params.slug.toString()
const { data, error } = await useFetch('/api/products/product', {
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
  description: data.value.excerpt,
})

defineProduct({
  name: data.value.title,
  offers: [{ price: data.value.price }],
  description: data.value.excerpt,
})
</script>

<template>
  <shop-wrapper v-if="data">
    <product-details :product="data" />
    <section
      v-if="data.relatedProductIds"
      aria-labelledby="featured-products"
    >
      <h1 id="featured-products">
        {{ $t("relatedProducts") }}
      </h1>
      <product-list :product-ids="data.relatedProductIds" />
    </section>
  </shop-wrapper>
</template>
