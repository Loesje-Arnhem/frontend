<script setup lang="ts">
definePageMeta({
  i18n: {
    paths: {
      nl: '/posters/favorieten',
    },
  },
})

const favorites = useFavoriteIds()
</script>

<template>
  <client-only>
    <posters-overview-section
      v-if="favorites.length"
      :include="favorites"
      :title="$t('favorites')"
    />
    <center-wrapper v-else>
      <p>{{ $t("noFavorites") }}</p>
    </center-wrapper>
  </client-only>
</template>
