<script setup>
import { useFavoritesStore } from '../stores/favorites'
import { imageUrl, onImageError, productTitle } from '../helpers'

defineProps({
  product: Object
})

const favorites = useFavoritesStore()
</script>

<template>
  <div class="favorite">
    <RouterLink :to="`/products/${product.id}`">
      <img
        class="favorite__img"
        :src="imageUrl(product.images[0])"
        :alt="product.name"
        @error="onImageError"
      />
    </RouterLink>
    <div class="favorite__info">
      <RouterLink class="favorite__title" :to="`/products/${product.id}`">{{
        productTitle(product)
      }}</RouterLink>
      <p class="favorite__id">#{{ product.id }}</p>
    </div>
    <button class="favorite__remove" @click="favorites.remove(product.id)">
      <img src="../assets/icons/close.svg" alt="Remove" />
    </button>
  </div>
</template>

<style scoped>
.favorite {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 16px 0;
}

.favorite__img {
  width: 90px;
  height: 90px;
  object-fit: contain;
}

.favorite__info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.favorite__title {
  font-size: 16px;
  line-height: 24px;
  transition: opacity 0.3s;
}

.favorite__title:hover {
  opacity: 0.6;
}

.favorite__id {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 14px;
  line-height: 24px;
}

.favorite__remove {
  flex-shrink: 0;
  transition: opacity 0.3s;
}

.favorite__remove:hover {
  opacity: 0.5;
}
</style>
