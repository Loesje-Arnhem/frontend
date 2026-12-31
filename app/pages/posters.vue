<script lang="ts" setup>
definePageMeta({
  i18n: {
    paths: {
      nl: '/posters',
    },
  },
  key: route => route.fullPath,
})

useMeta({
  title: 'Posters',
})
</script>

<template>
  <div>
    <poster-navigation />
    <nuxt-page />
  </div>
</template>
