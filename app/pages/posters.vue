<script lang="ts" setup>
definePageMeta({
  i18n: {
    paths: {
      nl: '/posters',
    },
  },
  key: route => route.fullPath,
})

const { t } = useI18n()

useMeta({
  title: t('posters'),
})
</script>

<template>
  <div>
    <poster-navigation />
    <nuxt-page />
  </div>
</template>
