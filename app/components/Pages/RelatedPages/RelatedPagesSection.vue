<script lang="ts" setup>
const props = defineProps<{
  parentId: number
  exclude: number
}>()

const { data } = useFetch('/api/pages/related-pages', {
  query: {
    parentId: props.parentId,
    exclude: props.exclude,
  },
})
</script>

<template>
  <section
    v-if="data?.length"
    :class="$style['related-pages']"
    aria-labelledby="related-pages-title"
  >
    <h2
      id="related-pages-title"
      class="sr-only"
    >
      {{ $t("otherPages") }}
    </h2>
    <related-pages-list :pages="data" />
  </section>
</template>

<style module>
.related-pages {
  @mixin block;
}
</style>
