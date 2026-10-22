<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProduct } from '../api'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useFavoritesStore } from '../stores/favorites'
import { formatPrice, getPrice, productTitle, charText } from '../helpers'
import ProductGallery from '../components/ProductGallery.vue'
import ProductList from '../components/ProductList.vue'
import UiButton from '../components/ui/UiButton.vue'
import UiRating from '../components/ui/UiRating.vue'
import screenIcon from '../assets/icons/screen-size.svg'
import cpuIcon from '../assets/icons/cpu.svg'
import coresIcon from '../assets/icons/cores.svg'
import batteryIcon from '../assets/icons/battery.svg'

const charIcons = {
  Диагональ: screenIcon,
  Разрешение: screenIcon,
  Процессор: cpuIcon,
  'Кол-во ядер': coresIcon,
  'Объем встроенной памяти': coresIcon,
  'Объем оперативной памяти': coresIcon,
  Аккумулятор: batteryIcon,
  Питание: batteryIcon,
  'Время работы': batteryIcon
}

const route = useRoute()
const router = useRouter()
const store = useProductsStore()
const cart = useCartStore()
const favorites = useFavoritesStore()

const product = ref(null)
const loading = ref(true)
const expanded = ref(false)

async function load() {
  loading.value = true
  expanded.value = false
  try {
    const data = await getProduct(route.params.id)
    product.value = data.id ? data : null
  } catch (e) {
    product.value = null
  }
  loading.value = false
}

watch(() => route.params.id, load, { immediate: true })

const mainChars = computed(() => product.value.characteristics.slice(0, 6))

const description = computed(() =>
  product.value.characteristics.map((c) => `${c.characteristic}: ${charText(c)}`).join('. ')
)

const shortDescription = computed(() => description.value.slice(0, 150))

const details = computed(() =>
  [
    { name: 'Категория', value: product.value.category },
    { name: 'Цвет', value: product.value.color },
    ...product.value.characteristics.map((c) => ({ name: c.characteristic, value: charText(c) })),
    { name: 'Страна производства', value: product.value.country },
    { name: 'Гарантия', value: `${product.value.guarantee} мес.` }
  ].filter((row) => row.value !== 'none')
)

const cartText = computed(() => {
  if (!product.value.is_available) return 'Out of Stock'
  return cart.has(product.value.id) ? 'In Cart' : 'Add to Cart'
})

const related = computed(() =>
  store.items
    .filter((p) => p.category === product.value.category && p.id !== product.value.id)
    .slice(0, 4)
)

function addToCart() {
  if (cart.has(product.value.id)) {
    router.push('/cart')
  } else {
    cart.add(product.value)
  }
}
</script>

<template>
  <p class="message" v-if="loading">Loading...</p>
  <p class="message" v-else-if="!product">Product not found</p>

  <template v-else>
    <section class="product">
      <div class="container product__inner">
        <ProductGallery :images="product.images" :name="product.name" />

        <div class="product__info">
          <div class="product__content">
            <div class="product__head">
              <h1 class="product__title">{{ productTitle(product) }}</h1>
              <div class="product__prices">
                <p class="product__price">{{ formatPrice(getPrice(product)) }}</p>
                <p class="product__old-price" v-if="product.discount_price">
                  {{ formatPrice(product.price) }}
                </p>
              </div>
            </div>

            <div class="product__about">
              <ul class="product__chars">
                <li class="product__char" v-for="char in mainChars" :key="char.characteristic">
                  <img
                    :src="charIcons[char.characteristic] || screenIcon"
                    alt=""
                    width="24"
                    height="24"
                  />
                  <p class="product__char-text">
                    <span class="product__char-name">{{ char.characteristic }}</span>
                    {{ charText(char) }}
                  </p>
                </li>
              </ul>

              <p class="product__desc">
                {{ expanded ? description : shortDescription }}
                <button
                  class="product__more"
                  v-if="description.length > 150"
                  type="button"
                  @click="expanded = !expanded"
                >
                  {{ expanded ? 'less' : 'more...' }}
                </button>
              </p>
            </div>
          </div>

          <div class="product__buttons">
            <UiButton variant="stroke" @click="favorites.toggle(product)">
              {{ favorites.has(product.id) ? 'In Wishlist' : 'Add to Wishlist' }}
            </UiButton>
            <UiButton :disabled="!product.is_available" @click="addToCart">{{ cartText }}</UiButton>
          </div>

          <ul class="product__features">
            <li class="product__feature">
              <span class="product__feature-icon">
                <img src="../assets/icons/delivery.svg" alt="" />
              </span>
              <p>Free Delivery<br /><span class="product__feature-value">1-2 day</span></p>
            </li>
            <li class="product__feature">
              <span class="product__feature-icon">
                <img src="../assets/icons/shop.svg" alt="" />
              </span>
              <p>
                {{ product.is_available ? 'In Stock' : 'Out of Stock' }}<br />
                <span class="product__feature-value">{{
                  product.is_available ? 'Today' : 'On order'
                }}</span>
              </p>
            </li>
            <li class="product__feature">
              <span class="product__feature-icon">
                <img src="../assets/icons/verify.svg" alt="" />
              </span>
              <p>
                Guaranteed<br /><span class="product__feature-value"
                  >{{ product.guarantee }} months</span
                >
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="details">
      <div class="container details__card">
        <h2 class="title">Details</h2>
        <ul class="details__list">
          <li class="details__row" v-for="row in details" :key="row.name">
            <span class="details__name">{{ row.name }}</span>
            <span class="details__value">{{ row.value }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="reviews">
      <div class="container">
        <div class="reviews__card">
          <p class="reviews__rating">{{ product.rating.toFixed(1) }}</p>
          <p class="reviews__count">of {{ product.count_review }} reviews</p>
          <UiRating :rating="product.rating" />
        </div>
      </div>
    </section>

    <section class="related" v-if="related.length">
      <div class="container">
        <h2 class="title related__title">Related Products</h2>
        <ProductList :products="related" />
      </div>
    </section>
  </template>
</template>

<style scoped>
.product {
  padding: 112px 0;
}

.product__inner {
  display: flex;
  align-items: center;
  gap: 48px;
}

.product__info {
  display: flex;
  flex-direction: column;
  gap: 32px;
  flex: 1;
}

.product__content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.product__head,
.product__about {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.product__title {
  font-size: 40px;
  line-height: 40px;
}

.product__prices {
  display: flex;
  align-items: center;
  gap: 16px;
}

.product__price {
  font-size: 32px;
  line-height: 48px;
  letter-spacing: 0.96px;
}

.product__old-price {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 24px;
  line-height: 32px;
  letter-spacing: 0.72px;
  color: #a0a0a0;
  text-decoration: line-through;
}

.product__chars {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.product__char {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 0 168px;
  max-width: calc((100% - 32px) / 3);
  min-height: 64px;
  padding: 8px 16px;
  background: #f4f4f4;
  border-radius: 7px;
}

.product__char img {
  flex-shrink: 0;
}

.product__char-text {
  font-size: 14px;
  line-height: 16px;
  color: #4e4e4e;
  word-break: break-word;
}

.product__char-name {
  display: block;
  font-family: var(--font-second);
  font-style: normal;
  color: #a7a7a7;
}

.product__desc {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 14px;
  line-height: 24px;
  letter-spacing: 0.42px;
  color: #6c6c6c;
}

.product__more {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 14px;
  line-height: 24px;
  color: #2c2c2c;
  text-decoration: underline;
  transition: opacity 0.3s;
}

.product__more:hover {
  opacity: 0.6;
}

.product__buttons {
  display: flex;
  gap: 16px;
}

.product__buttons > * {
  flex: 1;
}

.product__features {
  display: flex;
  gap: 32px;
}

.product__feature {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  font-size: 14px;
  line-height: 24px;
  color: #717171;
}

.product__feature-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  background: var(--gray-card);
  border-radius: 11px;
}

.product__feature-value {
  color: var(--black);
}

.details {
  padding: 80px 0;
  background: var(--gray-light);
}

.details__card {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 48px 40px 40px;
  background: var(--white);
  border-radius: 8px;
}

.details__list {
  display: flex;
  flex-direction: column;
  gap: 24px;
  font-family: var(--font-second);
  font-style: normal;
  line-height: 24px;
}

.details__row {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 8px;
  border-bottom: 0.5px solid #cdcdcd;
}

.details__name {
  font-size: 16px;
}

.details__value {
  font-size: 15px;
  text-align: right;
}

.reviews {
  padding: 88px 0;
}

.reviews__card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  width: 184px;
  padding: 32px;
  background: var(--gray-light);
  border-radius: 25px;
}

.reviews__rating {
  font-size: 56px;
  line-height: 56px;
}

.reviews__count {
  font-size: 15px;
  line-height: 16px;
  opacity: 0.3;
}

.related {
  padding: 80px 0;
}

.related__title {
  margin-bottom: 32px;
}
</style>
