<script lang="ts" setup>
import { NewsletterList } from '~/enums/newsletterList'
import { Endpoints } from '~/enums/endpoints'

const { required, email } = useValidators()

const formData = reactive({
  email: '',
  firstName: '',
  lastName: '',
  list: NewsletterList.Website,
})

const rules = {
  email: { required, email },
}

const { v$, loading, error, submit, submitted } = useForm(
  rules,
  formData,
  Endpoints.FormNewsletter,
)
</script>

<template>
  <div
    v-if="submitted"
    class="success"
  >
    <p>
      {{ $t("workshopConfirmation") }}
    </p>
  </div>
  <app-form
    v-else
    class="form"
    :loading="loading"
    :error="error"
    :button-title="$t('signUp')"
    @submit="submit"
  >
    <form-fieldset :title="$t('subscribeNewsletter')">
      <input-text-field
        id="email"
        v-model="formData.email"
        name="email"
        :errors="v$.email.$errors"
        :title="$t('emailAddress')"
        type="email"
        autocomplete="email"
        @blur="v$.email.$touch"
      />
    </form-fieldset>
  </app-form>
</template>
