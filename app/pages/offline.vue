<script lang="ts" setup>
definePageMeta({
  layout: false,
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
  <main>
    <center-wrapper size="sm">
      <h1>{{ $t('offlineTitle') }}</h1>
      <p>{{ $t('offlineMessage') }}</p>
      <app-button id="retry">
        {{ $t('retry') }}
      </app-button>
    </center-wrapper>
  </main>
</template>

<style lang="css" scoped>
main {
  display: grid;
  align-items: center;
  min-block-size: 100dvh;
  padding-block: var(--gutter);
  text-align: center;
}

#retry:focus-visible {
  outline: 2px solid var(--color-black);
  outline-offset: 4px;
}
</style>
