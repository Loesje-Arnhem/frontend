<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: {
      nl: '/dagelijkse-poster',
    },
  },
})
</script>

<template>
  <center-wrapper size="sm">
    <daily-poster
      class="daily-poster"
      sizes="90vw sm:540px"
    />
  </center-wrapper>
</template>

<style lang="css" scoped>
.daily-poster {
  margin-block: 4em;
}
</style>
