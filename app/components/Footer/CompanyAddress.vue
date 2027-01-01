<script lang="ts" setup>
const appConfig = useAppConfig()
const { email, emailShop, kvk, vat, iban } = appConfig.address
</script>

<template>
  <address
    itemscope
    itemtype="http://schema.org/Organization"
  >
    <h2 itemprop="name">
      {{ $t("contact") }}
    </h2>

    <ul class="list">
      <li>
        <nuxt-link
          :to="`mailto:${email}`"
          itemprop="email"
          class="link"
          :external="true"
        >
          <app-icon
            icon="envelope"
            :width="20"
            :height="20"
            class="icon"
          />
          <span class="title">{{ email }}</span>
        </nuxt-link>
      </li>
      <li>
        <nuxt-link
          :to="`mailto:${emailShop}`"
          itemprop="email"
          class="link"
          :external="true"
        >
          <app-icon
            icon="envelope"
            :width="20"
            :height="20"
            class="icon"
          />
          <span class="title">{{ emailShop }}</span>
        </nuxt-link>
      </li>
    </ul>
    <div class="company-details">
      {{ $t("ibanLabel") }} {{ iban }}<br>
      {{ $t("chamberOfCommerceLabel") }} {{ kvk }}<br>
      {{ $t("vatLabel") }} {{ vat }}<br>
    </div>
  </address>
</template>

<style lang="css" scoped>
.list {
  @mixin list-reset;

  margin-block-end: var(--spacing-m);
}

.link {
  display: flex;
  gap: 0.5em;
  margin-block-end: 0.5em;
}

.icon {
  translate: 0 0.2em;
}

.company-details {
  font-size: var(--font-size-sm);
}
</style>
