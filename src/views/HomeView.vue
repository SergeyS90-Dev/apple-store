<script setup>
import { useProductsStore } from '../stores/products'
import HomeHero from '../components/HomeHero.vue'
import HomeBanners from '../components/HomeBanners.vue'
import CategoryList from '../components/CategoryList.vue'
import HomeTabs from '../components/HomeTabs.vue'
import HomePromo from '../components/HomePromo.vue'
import HomeSale from '../components/HomeSale.vue'
import ProductList from '../components/ProductList.vue'

const store = useProductsStore()
</script>

<template>
  <HomeHero />
  <HomeBanners />
  <CategoryList />
  <HomeTabs />
  <HomePromo />
  <section class="discounts">
    <div class="container">
      <h2 class="title discounts__title">Discounts up to -50%</h2>
      <ProductList :products="store.discounts" />
    </div>
  </section>
  <HomeSale />
</template>

<style scoped>
.discounts {
  padding: 80px 0;
}

.discounts__title {
  margin-bottom: 32px;
}
</style>
