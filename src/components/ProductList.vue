<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  products: Array,
  cols: { type: Number, default: 4 }
})
</script>

<template>
  <ul class="products" :class="`products--${cols}`">
    <li class="products__item" v-for="product in products" :key="product.id">
      <ProductCard :product="product" />
    </li>
  </ul>
</template>

<style scoped>
.products {
  display: grid;
  gap: 16px;
}

.products--4 {
  grid-template-columns: repeat(4, 1fr);
}

.products--3 {
  grid-template-columns: repeat(3, 1fr);
  row-gap: 24px;
}

.products__item {
  display: flex;
}
</style>
