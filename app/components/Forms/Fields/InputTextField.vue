<script lang="ts" setup>
import type { ErrorObject } from '@vuelidate/core'

defineOptions({
  inheritAttrs: false,
})

withDefaults(
  defineProps<{
    title: string
    description?: string | null
    name: string
    id: string
    type?: 'text' | 'date' | 'email' | 'time' | 'password' | 'tel' | 'search'
    errors?: ErrorObject[]
  }>(),
  {
    type: 'text',
    description: null,
    errors: () => [],
  },
)
const emit = defineEmits<{
  'keyup-down': []
  'keyup-up': []
  'change': [value: string]
  'blur': []
}>()

const model = defineModel<string | number>({ required: true })

const onChange = (event: Event) => {
  if (event.currentTarget instanceof HTMLInputElement) {
    emit('change', event.currentTarget.value)
  }
}
</script>

<template>
  <form-field
    :id
    :errors="errors"
    :title="title"
    :description="description"
  >
    <input
      v-bind="$attrs"
      :id
      v-model="model"
      :name
      :type
      class="input"
      @keyup.down="$emit('keyup-down')"
      @keyup.up="$emit('keyup-up')"
      @change="onChange"
      @blur="$emit('blur')"
    >
  </form-field>
</template>
