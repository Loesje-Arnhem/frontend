<script lang="ts" setup>
defineProps<{
  path: string
}>()

const { clubCollect } = useAppConfig()

const { onLoaded } = useScript<ClubCollectApi>(
  {
    src: clubCollect.widgets,
    async: true,
    referrerpolicy: false,
    crossorigin: false,
  },
  {
    use: () => window.ClubCollect,
  },
)

onMounted(() => {
  onLoaded((api) => {
    api.setupWidgets()
  })
})
</script>

<template>
  <clubcollect-widget
    force-display="true"
    type="form-page"
    :path="path"
  />
</template>
