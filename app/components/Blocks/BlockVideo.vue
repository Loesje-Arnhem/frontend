<template>
  <div>
    <button
      type="button"
      @click="openVideo"
    >
      {{ $t("openVideo") }}
    </button>
    <video
      ref="video"
      :width="640"
      :height="480"
      autoplay
    />
  </div>
</template>

<script lang="ts" setup>
const video = useTemplateRef('video')

const openVideo = async () => {
  if (!video.value) {
    return
  }
  const stream = await navigator.mediaDevices.getUserMedia({
    video: true,
  })
  video.value.srcObject = stream
  video.value.play()
}
</script>
