<script setup>
import phonesIcon from '../assets/icons/cat-phones.svg'
import watchesIcon from '../assets/icons/cat-watches.svg'
import headphonesIcon from '../assets/icons/cat-headphones.svg'
import computersIcon from '../assets/icons/cat-computers.svg'
import gamingIcon from '../assets/icons/cat-gaming.svg'

const categories = [
  { name: 'Смартфоны', title: 'Phones', icon: phonesIcon },
  { name: 'Часы', title: 'Smart Watches', icon: watchesIcon },
  { name: 'Планшеты', title: 'Tablets', icon: phonesIcon },
  { name: 'Гаджеты', title: 'Headphones', icon: headphonesIcon },
  { name: 'Компьютеры', title: 'Computers', icon: computersIcon },
  { name: 'Аксессуары', title: 'Accessories', icon: gamingIcon }
]
</script>

<template>
  <section class="categories">
    <div class="container">
      <div class="categories__top">
        <h2 class="title">Browse By Category</h2>
        <div class="categories__arrows">
          <img class="categories__arrow" src="../assets/icons/arrow-big.svg" alt="" />
          <img
            class="categories__arrow categories__arrow--next"
            src="../assets/icons/arrow-big.svg"
            alt=""
          />
        </div>
      </div>

      <ul class="categories__list">
        <li v-for="category in categories" :key="category.name">
          <RouterLink
            class="categories__card"
            :to="{ path: '/products', query: { category: category.name } }"
          >
            <img :src="category.icon" alt="" width="48" height="48" />
            <span>{{ category.title }}</span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.categories {
  padding: 80px 0;
  background: var(--gray-light);
}

.categories__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32px;
}

.categories__top .title {
  letter-spacing: 0.24px;
}

.categories__arrows {
  display: flex;
  gap: 16px;
}

.categories__arrow--next {
  transform: rotate(180deg);
}

.categories__list {
  display: flex;
  gap: 32px;
}

.categories__card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 160px;
  height: 128px;
  font-size: 16px;
  line-height: 24px;
  white-space: nowrap;
  background: #ededed;
  border-radius: 15px;
  transition:
    background 0.3s,
    color 0.3s;
}

.categories__card:hover {
  background: #e0e0e0;
}
</style>
