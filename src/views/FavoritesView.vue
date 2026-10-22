<script setup>
import { useFavoritesStore } from '../stores/favorites'
import FavoriteItem from '../components/FavoriteItem.vue'
import UiButton from '../components/ui/UiButton.vue'

const favorites = useFavoritesStore()
</script>

<template>
  <section class="favorites">
    <div class="container">
      <div class="favorites__inner">
        <h1 class="favorites__title">Favorite</h1>

        <div class="favorites__empty" v-if="!favorites.items.length">
          <p>No favorite products yet</p>
          <UiButton variant="stroke" to="/products">Go to catalog</UiButton>
        </div>
        <div class="favorites__list" v-else>
          <template v-for="product in favorites.items" :key="product.id">
            <hr class="favorites__divider" />
            <FavoriteItem :product="product" />
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.favorites {
  padding: 112px 0 141px;
}

.favorites__inner {
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 349px;
  margin-left: 375px;
}

.favorites__title {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 24px;
  line-height: 24px;
}

.favorites__empty {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  font-size: 18px;
  line-height: 24px;
  color: var(--gray);
}

.favorites__list {
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 324px;
}

.favorites__divider {
  width: 100%;
  margin: 0 0 -1px;
  border: none;
  border-top: 0.5px solid var(--divider);
}
</style>
