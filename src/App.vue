<script setup>
import { onMounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { useProductsStore } from './stores/products'

const productsStore = useProductsStore()

onMounted(() => {
  productsStore.fetchProducts()
})
</script>

<template>
  <AppHeader />
  <main>
    <p class="message" v-if="productsStore.error">{{ productsStore.error }}</p>
    <RouterView />
  </main>
  <AppFooter />
</template>
