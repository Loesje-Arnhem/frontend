<script lang="ts" setup>
const favorites = useFavoriteIds()
const route = useRoute()

const localePath = useLocalePath()
const localeRoute = useLocaleRoute()

const showFavorites = computed(() => {
  if (!import.meta.client) {
    return false
  }

  const path = localeRoute({ name: 'posters-favorites' })
  return favorites.value.length && route.name !== path?.name
})

const showOverview = computed(() => {
  const path = localeRoute({ name: 'posters' })
  return route.name !== path?.name
})
</script>

<template>
  <center-wrapper v-if="showFavorites || showOverview">
    <nav>
      <transition name="slide">
        <nuxt-link
          v-if="showOverview"
          :to="localePath({ name: 'posters' })"
          class="btn-search"
        >
          <app-icon
            icon="chevron-left"
            :width="12"
            :height="12"
          />
          {{ $t("overview") }}
        </nuxt-link>
      </transition>
      <transition name="slide">
        <nuxt-link
          v-if="showFavorites"
          :to="localePath({ name: 'posters-favorites' })"
          class="btn-favorites"
        >
          {{ $t("yourFavorites") }}
          <app-icon
            icon="chevron-right"
            :width="12"
            :height="12"
          />
        </nuxt-link>
      </transition>
    </nav>
  </center-wrapper>
</template>

<style lang="css" scoped>
nav {
  @mixin hide-for-print;

  @media (--stand-alone) {
    padding-block-start: env(safe-area-inset-top);
  }

  display: flex;
  margin-block-end: 1em;
}

a {
  display: flex;
  align-items: center;
}

.icon {
  @mixin icon 0.8em;

  translate: 0 0.1em;
  transition: translate var(--animation);
}

/* stylelint-disable no-descending-specificity */
.btn-search {
  & .icon {
    margin-inline-end: 0.25em;
  }

  &:hover .icon {
    translate: -0.2em 0.1em;
  }
}

.btn-favorites {
  margin-inline-start: auto;

  & .icon {
    margin-inline-start: 0.25em;
  }

  &:hover .icon {
    translate: 0.2em 0.1em;
  }
}
/* stylelint-enable no-descending-specificity */

.slide-enter-active,
.slide-leave-active {
  transition: opacity var(--animation), translate var(--animation);
}

.slide-enter,
.slide-leave-to {
  opacity: 0;
  translate: 0 -0.5em;
}
</style>
