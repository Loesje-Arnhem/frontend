<script lang="ts" setup>
import { useVuelidate } from '@vuelidate/core'

defineEmits<{
  'update:firstName': [value: string]
  'update:lastName': [value: string]
  'update:email': [value: string]
  'update:company': [value: string]
}>()

const props = defineProps<{
  firstName: string
  lastName: string
  company: string
  email: string
  id: string
}>()

const { required, email: emailRules } = useValidators()

const rules = {
  firstName: { required },
  lastName: { required },
  email: { required, emailRules },
}
const v$ = useVuelidate(rules, props)
</script>

<template>
  <form-fieldset
    :title="$t('billingDetails')"
    class="fields"
  >
    <input-text-field
      :id="`${id}-firstName`"
      :model-value="firstName"
      :title="$t('firstName')"
      class="first-name"
      name="firstName"
      :errors="v$.firstName.$errors"
      autocomplete="given-name"
      @input="$emit('update:firstName', $event.target.value)"
      @change="$emit('update:firstName', $event)"
    />
    <input-text-field
      :id="`${id}-lastName`"
      :model-value="lastName"
      :title="$t('lastName')"
      class="last-name"
      name="lastName"
      :errors="v$.lastName.$errors"
      autocomplete="family-name"
      @input="$emit('update:lastName', $event.target.value)"
      @change="$emit('update:lastName', $event)"
    />
    <input-text-field
      :id="`${id}-email`"
      type="email"
      :model-value="email"
      class="email"
      :title="$t('emailAddress')"
      name="email"
      :errors="v$.email.$errors"
      autocomplete="email"
      @input="$emit('update:email', $event.target.value)"
    />
    <input-text-field
      :id="`${id}-companyName`"
      :model-value="company"
      class="company-name"
      :title="$t('companyName')"
      name="companyName"
      @input="$emit('update:company', $event.target.value)"
    />
  </form-fieldset>
</template>

<style lang="css" scoped>
.fields {
  & :deep(.fields) {
    @media (--viewport-sm) {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}
</style>
