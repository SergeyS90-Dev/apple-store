<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useFavoritesStore } from '../stores/favorites'
import { imageUrl, onImageError, formatPrice, getPrice, productTitle } from '../helpers'
import UiSearch from './ui/UiSearch.vue'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()
const cart = useCartStore()
const favorites = useFavoritesStore()

const results = computed(() => productsStore.found.slice(0, 5))
const showResults = computed(() => productsStore.search.trim() !== '' && route.path !== '/products')

function onSearch() {
  router.push('/products')
}

watch(
  () => route.path,
  (path) => {
    if (path !== '/products') productsStore.search = ''
  }
)
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <RouterLink class="header__logo" to="/">
        <img src="../assets/icons/logo.svg" alt="cyber" />
      </RouterLink>

      <form class="header__search" @submit.prevent="onSearch">
        <UiSearch v-model="productsStore.search" />

        <div class="header__results" v-if="showResults">
          <RouterLink
            class="header__result"
            v-for="product in results"
            :key="product.id"
            :to="`/products/${product.id}`"
          >
            <img
              class="header__result-img"
              :src="imageUrl(product.images[0])"
              :alt="product.name"
              @error="onImageError"
            />
            <span class="header__result-title">{{ productTitle(product) }}</span>
            <span class="header__result-price">{{ formatPrice(getPrice(product)) }}</span>
          </RouterLink>

          <p class="header__results-empty" v-if="!results.length">Nothing found</p>
          <button class="header__results-all" v-else type="submit">
            Show all results ({{ productsStore.found.length }})
          </button>
        </div>
      </form>

      <nav class="header__icons">
        <RouterLink class="header__icon" to="/favorites">
          <img src="../assets/icons/favorites.svg" alt="Favorites" />
          <span class="header__badge" v-if="favorites.count">{{ favorites.count }}</span>
        </RouterLink>
        <RouterLink class="header__icon" to="/cart">
          <img src="../assets/icons/cart.svg" alt="Cart" />
          <span class="header__badge" v-if="cart.count">{{ cart.count }}</span>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: var(--white);
  box-shadow: 0 1px 0 var(--line);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
}

.header__logo {
  transition: opacity 0.3s;
}

.header__logo:hover {
  opacity: 0.7;
}

.header__search {
  position: relative;
  width: 372px;
}

.header__results {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 8px;
  background: var(--white);
  border: 1px solid #ebebeb;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.header__result {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border-radius: 6px;
  transition: background 0.3s;
}

.header__result:hover {
  background: var(--gray-card);
}

.header__result-img {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  object-fit: contain;
}

.header__result-title {
  flex: 1;
  font-size: 14px;
  line-height: 20px;
}

.header__result-price {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 16px;
  line-height: 20px;
  white-space: nowrap;
}

.header__results-empty,
.header__results-all {
  padding: 8px;
  font-size: 14px;
  line-height: 20px;
  color: var(--gray);
  text-align: left;
}

.header__results-all {
  text-decoration: underline;
  transition: color 0.3s;
}

.header__results-all:hover {
  color: var(--black);
}

.header__icons {
  display: flex;
  align-items: center;
  gap: 24px;
}

.header__icon {
  position: relative;
  transition: opacity 0.3s;
}

.header__icon:hover {
  opacity: 0.6;
}

.header__badge {
  position: absolute;
  top: -4px;
  right: -6px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  font-family: var(--font-second);
  font-style: normal;
  font-size: 11px;
  line-height: 18px;
  color: var(--white);
  text-align: center;
  background: var(--black);
  border-radius: 9px;
}
</style>
