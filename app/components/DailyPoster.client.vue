<script lang="ts" setup>
withDefaults(
  defineProps<{
    sizes?: string
  }>(),
  {
    sizes: '100vw sm:270px',
  },
)

const poster = ref<Image | undefined>(undefined)

const { execute } = useFetch('/api/posters/daily-poster', {
  params: {
    date: getDailyPosterDate(),
  },
  onResponse({ response }) {
    localStorage.setItem(
      'daily-poster',
      JSON.stringify({
        ...response._data,
        date: getDailyPosterDate(),
      }),
    )
    poster.value = response._data
  },
  immediate: false,
})

onMounted(async () => {
  const posterFromStorage = await localStorage.getItem('daily-poster')
  if (posterFromStorage) {
    const parsedData = JSON.parse(posterFromStorage)
    if (parsedData.date === getDailyPosterDate()) {
      poster.value = parsedData
    }
    else {
      await execute()
    }
  }
  else {
    await execute()
  }
})
</script>

<template>
  <app-image
    v-if="poster"
    v-bind="poster"
    :sizes="sizes"
    :lazy="false"
  />
</template>
