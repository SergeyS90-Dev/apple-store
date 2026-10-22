<script setup>
import UiButton from './ui/UiButton.vue'
import popularImg from '../assets/img/popular-products.webp'
import ipadImg from '../assets/img/ipad-pro.webp'
import samsungImg from '../assets/img/samsung-galaxy.webp'
import macbookImg from '../assets/img/macbook-pro.webp'

const text =
  'iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.'

const promos = [
  { title: 'Popular Products', img: popularImg, height: 448, to: '/products' },
  {
    title: 'Ipad Pro',
    img: ipadImg,
    height: 366,
    to: { path: '/products', query: { category: 'Планшеты' } }
  },
  {
    title: 'Samsung Galaxy',
    img: samsungImg,
    height: 360,
    to: { path: '/products', query: { category: 'Смартфоны' } }
  },
  {
    title: 'Macbook Pro',
    img: macbookImg,
    height: 376,
    to: { path: '/products', query: { category: 'Компьютеры' } },
    dark: true
  }
]
</script>

<template>
  <section class="promo">
    <div
      class="promo__item"
      v-for="(promo, i) in promos"
      :key="promo.title"
      :class="[`promo__item--${i + 1}`, { 'promo__item--dark': promo.dark }]"
    >
      <img
        class="promo__img"
        :src="promo.img"
        alt=""
        width="360"
        :height="promo.height"
        loading="lazy"
      />
      <div class="promo__content">
        <h2 class="promo__title">{{ promo.title }}</h2>
        <p class="promo__text">{{ text }}</p>
        <UiButton :variant="promo.dark ? 'white' : 'stroke'" :to="promo.to">Shop Now</UiButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.promo {
  display: flex;
}

.promo__item {
  position: relative;
  flex: 1;
  min-width: 280px;
  height: 640px;
  padding: 376px 32px 56px;
}

.promo__item--1 {
  background: var(--white);
}

.promo__item--2 {
  background: #f9f9f9;
}

.promo__item--3 {
  background: #eaeaea;
}

.promo__item--4 {
  background: #2c2c2c;
}

.promo__item--dark {
  color: var(--white);
}

.promo__img {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
}

.promo__content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.promo__title {
  font-size: 33px;
  line-height: 48px;
}

.promo__text {
  max-width: 290px;
  font-size: 14px;
  line-height: 24px;
  color: var(--gray);
}
</style>
