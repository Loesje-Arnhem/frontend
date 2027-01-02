<script lang="ts" setup>
import { useVuelidate } from '@vuelidate/core'

const emit = defineEmits<{
  'update:country': [value: string]
  'update:postcode': [value: string]
  'update:street': [value: string]
  'update:house-number': [value: string]
  'update:city': [value: string]
  'update:house-number-suffix': [value: string]
  'update:address1': [value: string]
  'update:address2': [value: string]
}>()

const props = defineProps<{
  id: string
  city: string
  postcode: string
  street: string
  houseNumber: string
  country: string
  houseNumberSuffix: string
  address1: string
  address2: string
}>()

const formData = toRefs(props)

const pending = ref(false)
const errorMessage = ref<string | null>(null)
const { t } = useI18n()

const fetchAdress = async () => {
  emit('update:city', '')
  emit('update:street', '')

  if (v$.value.postcode.$invalid || v$.value.houseNumber.$invalid) {
    return
  }

  pending.value = true
  errorMessage.value = null

  try {
    const response = await $fetch('/api/address', {
      params: {
        postcode: formData.postcode.value,
        houseNumber: formData.houseNumber.value,
        houseNumberSuffix: formData.houseNumberSuffix.value,
      },
    })

    emit('update:city', response.city)
    emit('update:street', response.street)
  }
  catch (error) {
    errorMessage.value = t(getApiErrorMessage(error) ?? 'formError')
  }
  finally {
    pending.value = false
  }
}

const { required, numeric } = useValidators()

const rules = {
  houseNumber: { required, numeric },
  postcode: { required },
  city: { required },
  street: { required },
}
const v$ = useVuelidate(rules, props)

const { data } = await useFetch('/api/store/countries', {
  transform: countries => countries.map((item): Option => ({
    value: item.code,
    title: item.name,
  })),
})

const streetFieldsAreReadonly = computed(() => {
  if (props.country === 'NL' && !errorMessage.value) {
    return 'readonly'
  }
  return undefined
})
</script>

<template>
  <form-fieldset
    :title="$t('addressDetails')"
    class="fields"
  >
    <div class="country">
      <select-field
        v-if="data"
        :id="`${id}-country`"
        :model-value="country"
        :options="data"
        :title="$t('country')"
        class="country"
        name="country"
        autocomplete="country"
        @input="$emit('update:country', $event.target.value)"
      />
    </div>
    <template v-if="country === 'NL'">
      <div class="postcode">
        <input-text-field
          :id="`${id}-postcode`"
          :model-value="postcode"
          :title="$t('postalCode')"
          class="postcode"
          name="postcode"
          :errors="v$.postcode.$errors"
          autocomplete="postal-code"
          @input="$emit('update:postcode', $event.target.value)"
          @blur="fetchAdress"
        />
      </div>
      <input-text-field
        :id="`${id}-house-number`"
        :model-value="houseNumber"
        :title="$t('houseNumber')"
        name="house-number"
        :errors="v$.houseNumber.$errors"
        inputmode="numeric"
        @input="$emit('update:house-number', $event.target.value)"
        @blur="fetchAdress"
      />
      <input-text-field
        :id="`${id}-house-number-suffix`"
        :model-value="houseNumberSuffix"
        :title="$t('houseNumberSuffix')"
        class="house-number-suffix"
        name="house-number-suffix"
        @input="$emit('update:house-number-suffix', $event.target.value)"
        @blur="fetchAdress"
      />
    </template>
    <template v-else>
      <div class="postcode">
        <input-text-field
          :id="`${id}-postcode`"
          :model-value="postcode"
          :title="$t('postalCode')"
          class="postcode"
          name="postcode"
          :errors="v$.postcode.$errors"
          autocomplete="postal-code"
          @input="$emit('update:postcode', $event.target.value)"
        />
      </div>
      <div class="address1">
        <input-text-field
          :id="`${id}-address1`"
          :model-value="address1"
          :title="$t('streetAndNumber')"
          class="address1"
          name="address1"
          autocomplete="address1"
          @input="$emit('update:address1', $event.target.value)"
          @blur="fetchAdress"
        />
      </div>
      <div class="address2">
        <input-text-field
          :id="`${id}-address2`"
          :model-value="address2"
          :title="$t('addressLineTwo')"
          class="address2"
          name="address2"
          autocomplete="address2"
          @input="$emit('update:address2', $event.target.value)"
          @blur="fetchAdress"
        />
      </div>
    </template>

    <div class="city">
      <input-text-field
        :id="`${id}-city`"
        :model-value="city"
        :title="$t('city')"
        class="city"
        name="city"
        :errors="v$.city.$errors"
        autocomplete="city"
        :readonly="streetFieldsAreReadonly"
        @input="$emit('update:city', $event.target.value)"
      />
    </div>
    <div class="street">
      <input-text-field
        :id="`${id}-street`"
        :model-value="street"
        :title="$t('street')"
        class="street"
        name="street"
        autocomplete="street"
        :readonly="streetFieldsAreReadonly"
        @input="$emit('update:street', $event.target.value)"
      />
    </div>

    <form-error-message
      class="error-message"
      :error="errorMessage"
    />
  </form-fieldset>
</template>

<style lang="css" scoped>
.fields {
  & :deep(.fields) {
    grid-template-columns: repeat(2, 1fr);

    @media (--viewport-sm) {
      grid-template-columns: repeat(4, 1fr);
    }
  }
}

.address1,
.address2,
.postcode,
.street,
.city {
  grid-column: span 2;
}

.country,
.error-message {
  grid-column: span 2;

  @media (--viewport-sm) {
    grid-column: span 4;
  }
}
</style>
