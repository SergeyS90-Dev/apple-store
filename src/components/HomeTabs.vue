<script setup>
import { ref, computed } from 'vue'
import { useProductsStore } from '../stores/products'
import ProductList from './ProductList.vue'

const store = useProductsStore()

const tabs = [
  { key: 'newArrivals', title: 'New Arrival' },
  { key: 'bestsellers', title: 'Bestseller' },
  { key: 'featured', title: 'Featured Products' }
]

const active = ref('newArrivals')
const products = computed(() => {
  if (active.value === 'bestsellers') return store.bestsellers
  if (active.value === 'featured') return store.featured
  return store.newArrivals
})
</script>

<template>
  <section class="tabs">
    <div class="container">
      <div class="tabs__list">
        <button
          class="tabs__btn"
          v-for="tab in tabs"
          :key="tab.key"
          :class="{ 'tabs__btn--active': tab.key === active }"
          @click="active = tab.key"
        >
          {{ tab.title }}
        </button>
      </div>
      <ProductList :products="products" />
    </div>
  </section>
</template>

<style scoped>
.tabs {
  padding: 56px 0;
}

.tabs__list {
  display: flex;
  gap: 32px;
  margin-bottom: 32px;
}

.tabs__btn {
  font-size: 18px;
  line-height: 32px;
  color: #8b8b8b;
  border-bottom: 1px solid transparent;
  transition:
    color 0.3s,
    border-color 0.3s;
}

.tabs__btn:hover {
  color: var(--black);
}

.tabs__btn--active {
  color: var(--black);
  border-color: var(--black);
}
</style>
