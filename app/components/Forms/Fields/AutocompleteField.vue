<script lang="ts" setup>
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  results?: { id: number, title: string, uri: string }[]
  modelValue?: string
  title?: string
}>(), {
  results: () => [],
  modelValue: '',
  title: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'submit': [value: string]
}>()

const root = ref<HTMLElement | null>(null)
const arrowCounter = ref(-1)
const showList = ref(false)

const resultsWithHighlightText = computed(() => props.results.map(item => ({
  ...item,
  title: item.title.replace(
    new RegExp(`(^|)(${props.modelValue})(|$)`, 'ig'),
    '$1<strong>$2</strong>$3',
  ),
})))

const close = () => {
  arrowCounter.value = -1
  showList.value = false
}

const input = (event: Event) => {
  if (event.target instanceof HTMLInputElement) {
    showList.value = true
    emit('update:modelValue', event.target.value)
  }
}

const onArrowDown = () => {
  if (arrowCounter.value < resultsWithHighlightText.value.length - 1) {
    arrowCounter.value++
  }
}

const onArrowUp = () => {
  if (arrowCounter.value > 0) {
    arrowCounter.value--
  }
}

const submit = () => {
  const result = resultsWithHighlightText.value[arrowCounter.value]
  if (result) {
    return navigateTo(result.uri)
  }
  close()
  emit('submit', props.modelValue)
}

const reset = () => {
  emit('update:modelValue', '')
  emit('submit', '')
  close()
}

const handleClickOutside = (event: MouseEvent) => {
  if (event.target instanceof Node && !root.value?.contains(event.target)) {
    close()
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))
</script>

<template>
  <search
    ref="root"
    role="search"
  >
    <form
      method="get"
      class="form"
      @keyup.esc="reset"
      @submit.prevent="submit"
    >
      <legend class="sr-only">
        {{ $t("search") }}
      </legend>
      <div class="wrapper">
        <div class="input-wrapper">
          <input-text-field
            id="search"
            type="search"
            name="search"
            autocomplete="off"
            :model-value="modelValue"
            class="search"
            :title="$t('search')"
            v-bind="$attrs"
            @input="input"
            @keyup-down="onArrowDown"
            @keyup-up="onArrowUp"
          />
        </div>

        <div class="buttons">
          <button
            v-if="modelValue.length"
            type="button"
            class="btn-reset"
            @click="reset"
          >
            <app-icon
              icon="close"
              :width="24"
              :height="24"
              :title="$t('close')"
            />
          </button>
          <button
            type="submit"
            class="btn-submit"
          >
            <app-icon
              icon="search"
              :width="24"
              :height="24"
              :title="$t('search')"
            />
          </button>
        </div>
        <div
          v-if="resultsWithHighlightText.length && showList"
          class="autocomplete"
        >
          <ul class="list">
            <li
              v-for="(result, index) in resultsWithHighlightText"
              :key="result.id"
            >
              <nuxt-link
                :class="{ active: index === arrowCounter }"
                class="btn-result"
                :to="result.uri"
                v-html="result.title"
              />
            </li>
          </ul>
        </div>
      </div>
    </form>
  </search>
</template>

<style lang="css" scoped>
.form {
  margin-block-end: 1em;
}

.wrapper {
  position: relative;
}

.buttons {
  position: absolute;
  inset-block-start: 0.5em;
  inset-inline-end: 0.25em;
  display: flex;
  padding: 0.25em;
}

.btn-reset {
  margin-inline-end: 0.5em;
}

.autocomplete {
  position: absolute;
  inset-block-start: 100%;
  inset-inline: 0;
  z-index: var(--z-autocomplete);
  background: rgb(255 255 255 / 90%);
  border-color: var(--color-black);
  border-style: solid;
  border-width: 0 2px 2px;
}

.input-wrapper {
  & :deep(.label) {
    @mixin sr-only;
  }

  & :deep(.input) {
    padding: 0.75em 2em 0.75em 0.75em;
    border-image-source: none !important;
  }

  & :deep(::-webkit-search-decoration),
  & :deep(::-webkit-search-cancel-button),
  & :deep(::-webkit-search-results-button),
  & :deep(::-webkit-search-results-decoration) {
    display: none;
  }
}

.list {
  @mixin list-reset;
}

.btn-result {
  @mixin link-reset;

  display: block;
  inline-size: 100%;
  padding: 0.5em 0.75em;
  font-size: 1em;
  text-align: start;

  &.active,
  &:focus,
  &:hover {
    color: var(--color-white);
    background: var(--color-black);
  }
}
</style>
