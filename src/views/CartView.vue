<script setup>
import { ref } from 'vue'
import { useCartStore } from '../stores/cart'
import { formatPrice } from '../helpers'
import CartItem from '../components/CartItem.vue'
import UiButton from '../components/ui/UiButton.vue'

const cart = useCartStore()

const promo = ref('')
const card = ref('')
const promoError = ref('')
const cardError = ref('')
const ordered = ref(false)

function applyPromo() {
  promoError.value = promo.value ? 'Promo code not found' : ''
}

function applyCard() {
  cardError.value = card.value ? 'Card not found' : 'Enter card number'
}

function checkout() {
  cart.clear()
  ordered.value = true
}
</script>

<template>
  <section class="cart">
    <div class="container cart__inner">
      <div class="cart__left">
        <h1 class="cart__title">Shopping Cart</h1>

        <p class="cart__empty" v-if="ordered">Thank you! Your order has been placed.</p>
        <div class="cart__empty" v-else-if="!cart.items.length">
          <p>Your cart is empty</p>
          <UiButton variant="stroke" to="/products">Go to catalog</UiButton>
        </div>
        <div class="cart__list" v-else>
          <template v-for="(item, i) in cart.items" :key="item.product.id">
            <hr v-if="i > 0" class="cart__divider" />
            <CartItem :item="item" />
          </template>
        </div>
      </div>

      <div class="summary">
        <h2 class="summary__title">Order Summary</h2>

        <div class="summary__content">
          <div class="summary__block">
            <div class="summary__field">
              <label class="summary__label" for="promo">Discount code / Promo code</label>
              <div class="summary__input-wrap">
                <input
                  class="summary__input"
                  id="promo"
                  v-model="promo"
                  type="text"
                  placeholder="Code"
                  @keyup.enter="applyPromo"
                />
              </div>
              <p class="summary__error" v-if="promoError">{{ promoError }}</p>
            </div>

            <div class="summary__field">
              <label class="summary__label" for="card">Your bonus card number</label>
              <div class="summary__input-wrap summary__input-wrap--card">
                <input
                  class="summary__input"
                  id="card"
                  v-model="card"
                  type="text"
                  placeholder="Enter Card Number"
                />
                <button class="summary__apply" type="button" @click="applyCard">Apply</button>
              </div>
              <p class="summary__error" v-if="cardError">{{ cardError }}</p>
            </div>

            <div class="summary__prices">
              <p class="summary__row summary__row--main">
                <span>Subtotal</span>
                <span>{{ formatPrice(cart.subtotal) }}</span>
              </p>
              <div class="summary__taxes">
                <p class="summary__row">
                  <span class="summary__name">Estimated Tax</span>
                  <span>{{ formatPrice(cart.tax) }}</span>
                </p>
                <p class="summary__row">
                  <span class="summary__name">Estimated shipping &amp; Handling</span>
                  <span>{{ formatPrice(cart.shipping) }}</span>
                </p>
              </div>
              <p class="summary__row summary__row--main">
                <span>Total</span>
                <span>{{ formatPrice(cart.total) }}</span>
              </p>
            </div>
          </div>

          <UiButton class="summary__checkout" :disabled="!cart.items.length" @click="checkout"
            >Checkout</UiButton
          >
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cart {
  padding: 112px 0;
}

.cart__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: start;
  gap: 48px;
}

.cart__left {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.cart__title {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 24px;
  line-height: 24px;
}

.cart__empty {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  font-size: 18px;
  line-height: 24px;
  color: var(--gray);
}

.cart__list {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.cart__divider {
  width: 100%;
  margin: 0 0 -1px;
  border: none;
  border-top: 0.5px solid var(--divider);
}

.summary {
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 55px 63px;
  border: 1px solid #ebebeb;
  border-radius: 10px;
}

.summary__title {
  font-size: 20px;
  line-height: 16px;
  color: #111;
}

.summary__content {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.summary__block {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.summary__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.summary__label {
  font-size: 14px;
  line-height: 16px;
  color: var(--gray-dark);
}

.summary__input-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 56px;
  padding: 0 16px;
  background: var(--white);
  border: 0.5px solid #9f9f9f;
  border-radius: 7px;
  transition: border-color 0.3s;
}

.summary__input-wrap--card {
  height: 64px;
}

.summary__input-wrap:focus-within {
  border-color: var(--black);
}

.summary__input {
  flex: 1;
  min-width: 0;
  padding: 0;
  font-family: var(--font-second);
  font-size: 14px;
  line-height: 24px;
  letter-spacing: -0.07px;
  border: none;
  outline: none;
}

.summary__input::placeholder {
  color: #979797;
}

.summary__apply {
  height: 32px;
  padding: 0 21px;
  font-size: 12px;
  line-height: 16px;
  border: 1px solid var(--black);
  border-radius: 6px;
  transition:
    background 0.3s,
    color 0.3s;
}

.summary__apply:hover {
  color: var(--white);
  background: var(--black);
}

.summary__error {
  font-size: 12px;
  line-height: 16px;
  color: #d33;
}

.summary__prices {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.summary__taxes {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.summary__row {
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  line-height: 32px;
  letter-spacing: 0.48px;
}

.summary__name {
  font-family: var(--font-second);
  font-style: normal;
  color: var(--gray-dark);
}

.summary__checkout {
  width: 100%;
}
</style>
