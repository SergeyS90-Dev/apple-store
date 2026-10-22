<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useFavoritesStore } from '../stores/favorites'
import { imageUrl, onImageError, formatPrice, getPrice, productTitle } from '../helpers'
import UiButton from './ui/UiButton.vue'
import likeIcon from '../assets/icons/like.svg'
import likeActiveIcon from '../assets/icons/like-active.svg'

const props = defineProps({
  product: Object
})

const router = useRouter()
const cart = useCartStore()
const favorites = useFavoritesStore()

const buttonText = computed(() => {
  if (!props.product.is_available) return 'Out of Stock'
  return cart.has(props.product.id) ? 'In Cart' : 'Buy Now'
})

function buy() {
  if (cart.has(props.product.id)) {
    router.push('/cart')
  } else {
    cart.add(props.product)
  }
}
</script>

<template>
  <article class="card">
    <button class="card__like" @click="favorites.toggle(product)">
      <img
        :src="favorites.has(product.id) ? likeActiveIcon : likeIcon"
        alt="Like"
        width="32"
        height="32"
      />
    </button>

    <RouterLink class="card__image" :to="`/products/${product.id}`">
      <img :src="imageUrl(product.images[0])" :alt="product.name" @error="onImageError" />
    </RouterLink>

    <div class="card__content">
      <div class="card__info">
        <RouterLink class="card__title" :to="`/products/${product.id}`">{{
          productTitle(product)
        }}</RouterLink>
        <p class="card__price">{{ formatPrice(getPrice(product)) }}</p>
      </div>
      <UiButton class="card__btn" small :disabled="!product.is_available" @click="buy">{{
        buttonText
      }}</UiButton>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 24px 16px;
  background: var(--gray-card);
  border-radius: 9px;
  transition: box-shadow 0.3s;
}

.card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.card__like {
  align-self: flex-end;
  width: 32px;
  height: 32px;
  transition: transform 0.3s;
}

.card__like:hover {
  transform: scale(1.1);
}

.card__image img {
  width: 160px;
  height: 160px;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.card__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  flex: 1;
  width: 100%;
}

.card__info {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  width: 100%;
  text-align: center;
}

.card__title {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 16px;
  line-height: 24px;
  transition: opacity 0.3s;
}

.card__title:hover {
  opacity: 0.6;
}

.card__btn {
  min-width: 184px;
}

.card__price {
  margin-top: auto;
  font-family: var(--font-second);
  font-style: normal;
  font-size: 24px;
  line-height: 24px;
  letter-spacing: 0.72px;
}
</style>
