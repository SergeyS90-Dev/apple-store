<script setup>
import { useCartStore } from '../stores/cart'
import { imageUrl, onImageError, formatPrice, getPrice, productTitle } from '../helpers'
import UiCounter from './ui/UiCounter.vue'

defineProps({
  item: Object
})

const cart = useCartStore()
</script>

<template>
  <div class="cart-item">
    <RouterLink :to="`/products/${item.product.id}`">
      <img
        class="cart-item__img"
        :src="imageUrl(item.product.images[0])"
        :alt="item.product.name"
        @error="onImageError"
      />
    </RouterLink>
    <div class="cart-item__content">
      <div class="cart-item__info">
        <RouterLink class="cart-item__title" :to="`/products/${item.product.id}`">
          {{ productTitle(item.product) }}
        </RouterLink>
        <p class="cart-item__id">#{{ item.product.id }}</p>
      </div>
      <div class="cart-item__right">
        <UiCounter
          :value="item.count"
          @minus="cart.decrease(item.product.id)"
          @plus="cart.increase(item.product.id)"
        />
        <p class="cart-item__price">{{ formatPrice(getPrice(item.product) * item.count) }}</p>
        <button class="cart-item__remove" type="button" @click="cart.remove(item.product.id)">
          <img src="../assets/icons/close.svg" alt="Remove" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 16px 0;
}

.cart-item__img {
  width: 90px;
  height: 90px;
  object-fit: contain;
}

.cart-item__content {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 0;
  flex: 1;
}

.cart-item__info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1 1 0;
  min-width: 106px;
  padding-right: 8px;
}

.cart-item__title {
  font-size: 16px;
  line-height: 24px;
  transition: opacity 0.3s;
}

.cart-item__title:hover {
  opacity: 0.6;
}

.cart-item__id {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 14px;
  line-height: 24px;
}

.cart-item__right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.cart-item__price {
  font-size: 20px;
  line-height: 32px;
  letter-spacing: 0.6px;
  text-align: right;
  white-space: nowrap;
}

.cart-item__remove {
  transition: opacity 0.3s;
}

.cart-item__remove:hover {
  opacity: 0.5;
}
</style>
