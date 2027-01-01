<script lang="ts" setup>
const cart = useCartState()
const localePath = useLocalePath()

const loading = ref(false)
</script>

<template>
  <div v-if="cart">
    <div class="cart">
      <table
        v-if="cart.items.length"
        class="list table-large"
      >
        <thead>
          <tr>
            <th />
            <th />
            <th>{{ $t("product") }}</th>
            <th>{{ $t("price") }}</th>
            <th>{{ $t("quantity") }}</th>
            <th>{{ $t("subtotal") }}</th>
          </tr>
        </thead>
        <tbody>
          <cart-list-item
            v-for="item in cart.items"
            :key="item.key"
            :item="item"
            @is-loading="(value) => (loading = value)"
          />
        </tbody>
      </table>
      <p v-else>
        {{ $t("emptyCart") }}
      </p>
    </div>

    <div class="cart-footer">
      <h2>{{ $t("cartTotals") }}</h2>
      <div class="prices">
        <div class="label">
          {{ $t("subtotal") }}
        </div>

        <div class="value">
          {{ $n(cart.prices.totalItems, "currency") }}
        </div>

        <div class="label">
          {{ $t("send") }}
        </div>
        <div class="value">
          {{ $n(cart.prices.totalShipping, "currency") }}
        </div>
        <div class="label">
          {{ $t("total") }}
        </div>
        <div class="value">
          {{ $n(cart.prices.totalPrice, "currency") }} {{ $t("includingTax", { tax: $n(cart.prices.totalTax, "currency") }) }}
        </div>
      </div>

      <div class="coupon-form">
        <ul v-if="cart.coupons.length">
          <coupon-list-item
            v-for="coupon in cart.coupons"
            :key="coupon.code"
            :coupon="coupon"
          />
        </ul>
        <form-coupon v-else />
        <app-button
          v-if="cart"
          :to="localePath({ name: 'shop-checkout' })"
          :loading="loading"
        >
          {{ $t("checkout") }}
        </app-button>
      </div>
    </div>
  </div>
  <app-loader v-else />
</template>

<style lang="css" scoped>
.cart {
  margin-block-end: var(--spacing-l);
}

.list {
  @mixin list-reset;
}

.cart-footer {
  @media (--viewport-sm) {
    padding-inline-start: 50%;
  }
}

.prices {
  display: grid;
  grid-template-columns: 5em auto;
  column-gap: var(--spacing-s);
  margin-block-end: var(--spacing-m);
}
</style>
