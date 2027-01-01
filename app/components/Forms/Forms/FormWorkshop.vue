<script lang="ts" setup>
import useVuelidate from '@vuelidate/core'

const { required, numeric, email, minValue, maxValue } = useValidators()
const minDate: Ref<string | null> = ref(null)

const pending = ref(false)
const error = ref<string | null>(null)
const submitted = ref(false)
const { t } = useI18n()
const route = useRoute()

const formData = reactive({
  name: '',
  companyName: '',
  address: '',
  zipcode: '',
  city: '',
  phoneNumber: '',
  email: '',
  motivation: '',
  date: '',
  time: '',
  totalAttendees: 4,
  location: '',
  totalWorkshops: 1,
  theme: '',
})

const rules = {
  name: { required },
  companyName: { required },
  address: { required },
  zipcode: { required },
  city: { required },
  phoneNumber: { required },
  email: { required, email },
  motivation: {},
  date: { required },
  time: { required },
  totalAttendees: {
    required,
    numeric,
    minValue: minValue(4),
    maxValue: maxValue(16),
  },
  location: { required },
  totalWorkshops: { required, numeric },
  theme: {},
}

const v$ = useVuelidate(rules, formData)

const submit = async () => {
  const isFormCorrect = await v$.value.$validate()
  if (!isFormCorrect) {
    return
  }

  pending.value = true

  try {
    await $fetch(route.path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        ...formData,
        'totalWorkshops': formData.totalWorkshops.toString(),
        'totalAttendees': formData.totalAttendees.toString(),
        'form-name': 'Workshop',
      }).toString(),
    })
    submitted.value = true
  }
  catch (err) {
    error.value = t('formError')
  }
  finally {
    pending.value = false
  }
}

onMounted(() => {
  if (!import.meta.client) {
    return
  }
  const date = new Date()
  const day = date.getDate() > 9 ? date.getDate() : `0${date.getDate()}`
  const month
    = date.getMonth() > 9 ? date.getMonth() + 1 : `0${date.getMonth() + 1}`
  minDate.value = `${date.getFullYear()}-${month}-${day}`
})

const errorMessage = computed(() => {
  if (v$.value.$error) {
    return t('invalidForm')
  }
  else if (error.value) {
    return error.value
  }
  return null
})
</script>

<template>
  <center-wrapper size="lg">
    <section :aria-label="$t('registerWorkshop')">
      <h1>{{ $t("registerWorkshop") }}</h1>
      <div
        v-if="submitted"
        class="success"
      >
        <p>{{ $t("greeting", { name: formData.name }) }}</p>
        <p>
          {{ $t("workshopConfirmation") }}
        </p>
      </div>
      <app-form
        v-else
        name="Workshop"
        netlify
        netlify-honeypot="bot-field"
        :loading="pending"
        :error="errorMessage"
        :button-title="$t('signUp')"
        class="form"
        @submit="submit"
      >
        <input
          name="bot-field"
          type="hidden"
        >

        <form-fieldset
          :title="$t('companyDetails')"
          class="fields"
        >
          <input-text-field
            id="name"
            v-model="formData.name"
            name="name"
            :errors="v$.name.$errors"
            :title="$t('name')"
            autocomplete="name"
          />
          <input-text-field
            id="companyName"
            v-model="formData.companyName"
            name="companyName"
            :errors="v$.companyName.$errors"
            :title="$t('organizationName')"
          />
          <input-text-field
            id="email"
            v-model="formData.email"
            name="email"
            :errors="v$.email.$errors"
            :title="$t('emailAddress')"
            type="email"
            autocomplete="email"
          />
          <input-text-field
            id="phoneNumber"
            v-model="formData.phoneNumber"
            name="phoneNumber"
            :errors="v$.phoneNumber.$errors"
            :title="$t('phoneNumber')"
            type="tel"
            autocomplete="tel"
          />

          <input-text-field
            id="address"
            v-model="formData.address"
            name="address"
            :description="$t('companyAddressHint')"
            :errors="v$.address.$errors"
            :title="$t('streetAndNumber')"
          />
          <input-text-field
            id="zipcode"
            v-model="formData.zipcode"
            name="zipcode"
            :errors="v$.zipcode.$errors"
            :title="$t('postalCode')"
          />
          <input-text-field
            id="city"
            v-model="formData.city"
            name="city"
            :errors="v$.city.$errors"
            :title="$t('placeOfResidence')"
          />
        </form-fieldset>
        <form-fieldset
          :title="$t('workshop')"
          class="fields"
        >
          <div class="intro">
            {{ $t("workshopScheduleHint") }}
          </div>
          <input-text-field
            id="date"
            v-model="formData.date"
            name="date"
            :title="$t('workshopDate')"
            :errors="v$.date.$errors"
            :min="minDate"
            type="date"
          />
          <input-text-field
            id="time"
            v-model="formData.time"
            name="time"
            type="time"
            :errors="v$.time.$errors"
            :title="$t('workshopStartTime')"
          />

          <input-text-field
            id="totalAttendees"
            v-model.number="formData.totalAttendees"
            name="totalAttendees"
            min="1"
            :errors="v$.totalAttendees.$errors"
            :title="$t('participantCount')"
            inputmode="numeric"
          />

          <input-text-field
            id="location"
            v-model="formData.location"
            name="location"
            :errors="v$.location.$errors"
            :title="$t('workshopLocation')"
            :description="$t('workshopAddressHint')"
          />
          <input-text-field
            id="totalWorkshops"
            v-model.number="formData.totalWorkshops"
            name="totalWorkshops"
            min="1"
            :errors="v$.totalWorkshops.$errors"
            :title="$t('workshopCount')"
            inputmode="numeric"
          />

          <input-text-field
            id="theme"
            v-model="formData.theme"
            name="theme"
            :errors="v$.theme.$errors"
            :title="$t('workshopTheme')"
          />
          <div class="motivation">
            <textarea-field
              id="motivation"
              v-model="formData.motivation"
              name="motivation"
              rows="5"
              :description="$t('motivationHint')"
              :errors="v$.motivation.$errors"
              :title="$t('motivation')"
            />
          </div>
        </form-fieldset>
        <app-image
          class="image"
          src="/images/workshops.png"
          :width="495"
          :height="280"
          sizes="495px"
        />
      </app-form>
    </section>
  </center-wrapper>
</template>

<style lang="css" scoped>
.form {
  position: relative;
  padding-block-end: 2em;

  @media (--viewport-lg) {
    padding: 0 15em 2em 0;
  }
}

.fields {
  @media (--viewport-sm) {
    & :deep(.fields) {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}

.intro,
.motivation {
  @media (--viewport-sm) {
    grid-column: span 2;
  }
}

.image {
  display: none;

  @media (--viewport-lg) {
    position: absolute;
    inset-block-end: 3em;
    inset-inline-end: 3em;
    display: block;
    pointer-events: none;
    scale: -1 1;
  }
}

.success {
  max-inline-size: 80ch;
  margin-block-end: 3em;
}
</style>
