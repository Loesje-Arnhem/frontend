<script lang="ts" setup>
definePageMeta({
  i18n: {
    paths: {
      nl: '/offline',
    },
  },
})

const { t } = useI18n()

// The fallback is served at the requested URL without Nuxt hydration.
useHead({
  title: t('offlineTitle'),
  script: [{
    tagPosition: 'bodyClose',
    innerHTML: 'document.getElementById("retry").addEventListener("click", () => location.reload())',
  }],
})
</script>

<template>
  <center-wrapper size="sm">
    <h1>{{ $t('offlineTitle') }}</h1>
    <p>{{ $t('offlineMessage') }}</p>
    <app-button id="retry">
      {{ $t('retry') }}
    </app-button>
  </center-wrapper>
</template>
