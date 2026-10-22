<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../stores/products'
import { getChar, getPrice } from '../helpers'
import FilterGroup from '../components/FilterGroup.vue'
import ProductList from '../components/ProductList.vue'
import UiSelect from '../components/ui/UiSelect.vue'
import UiPagination from '../components/ui/UiPagination.vue'

const PER_PAGE = 9

const groups = [
  { key: 'category', title: 'Category', open: true },
  { key: 'brand', title: 'Brand' },
  { key: 'Аккумулятор', title: 'Battery capacity' },
  { key: 'Диагональ', title: 'Screen diagonal' },
  { key: 'Объем встроенной памяти', title: 'Built-in memory' }
]

const sortOptions = [
  { value: 'rating', label: 'By rating' },
  { value: 'cheap', label: 'Price: low to high' },
  { value: 'expensive', label: 'Price: high to low' },
  { value: 'new', label: 'Newest' },
  { value: 'reviews', label: 'By reviews' }
]

const store = useProductsStore()
const route = useRoute()

const selected = ref(emptyFilters())
const priceFrom = ref('')
const priceTo = ref('')
const sort = ref('rating')
const page = ref(1)

function emptyFilters() {
  const result = {}
  groups.forEach((group) => {
    result[group.key] = []
  })
  return result
}

function getValue(product, key) {
  if (key === 'category' || key === 'brand') return product[key]
  return getChar(product, key)
}

function getOptions(key) {
  const result = []
  for (const product of store.items) {
    const value = getValue(product, key)
    if (!value) continue
    const option = result.find((o) => o.value === value)
    if (option) {
      option.count++
    } else {
      result.push({ value, count: 1 })
    }
  }
  return result.sort(
    (a, b) => parseFloat(a.value) - parseFloat(b.value) || a.value.localeCompare(b.value)
  )
}

const options = computed(() => {
  const result = {}
  groups.forEach((group) => {
    result[group.key] = getOptions(group.key)
  })
  return result
})

const filtered = computed(() => {
  const list = store.found.filter((product) => {
    const price = getPrice(product)
    if (priceFrom.value && price < priceFrom.value) return false
    if (priceTo.value && price > priceTo.value) return false

    return groups.every((group) => {
      const values = selected.value[group.key]
      return values.length === 0 || values.includes(getValue(product, group.key))
    })
  })

  if (sort.value === 'cheap') {
    list.sort((a, b) => getPrice(a) - getPrice(b))
  } else if (sort.value === 'expensive') {
    list.sort((a, b) => getPrice(b) - getPrice(a))
  } else if (sort.value === 'new') {
    list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  } else if (sort.value === 'reviews') {
    list.sort((a, b) => b.count_review - a.count_review)
  } else {
    list.sort((a, b) => b.rating - a.rating)
  }
  return list
})

const pages = computed(() => Math.ceil(filtered.value.length / PER_PAGE))
const visible = computed(() =>
  filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE)
)

const hasFilters = computed(
  () => priceFrom.value || priceTo.value || groups.some((group) => selected.value[group.key].length)
)

function reset() {
  selected.value = emptyFilters()
  priceFrom.value = ''
  priceTo.value = ''
}

watch(filtered, () => {
  page.value = 1
})

watch(page, () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

watch(
  () => route.query.category,
  (category) => {
    if (category) {
      reset()
      selected.value.category = [category]
    }
  },
  { immediate: true }
)
</script>

<template>
  <section class="catalog">
    <div class="container catalog__inner">
      <aside class="catalog__filters">
        <FilterGroup
          v-for="group in groups"
          :key="group.key"
          v-model="selected[group.key]"
          :title="group.title"
          :options="options[group.key]"
          :open="group.open"
        />
        <FilterGroup title="Price">
          <div class="price">
            <label class="price__field">
              <span class="price__label">From</span>
              <input
                class="price__input"
                v-model.number="priceFrom"
                type="number"
                min="0"
                placeholder="0"
              />
            </label>
            <label class="price__field">
              <span class="price__label">To</span>
              <input
                class="price__input"
                v-model.number="priceTo"
                type="number"
                min="0"
                placeholder="200 000"
              />
            </label>
          </div>
        </FilterGroup>
        <button class="catalog__reset" v-if="hasFilters" type="button" @click="reset">
          Reset filters
        </button>
      </aside>

      <div class="catalog__main">
        <div class="catalog__top">
          <p class="catalog__count">
            Selected Products: <span class="catalog__number">{{ filtered.length }}</span>
          </p>
          <UiSelect v-model="sort" :options="sortOptions" />
        </div>

        <p class="message" v-if="store.loading">Loading...</p>
        <p class="message" v-else-if="!filtered.length && !store.error">Nothing found</p>
        <ProductList v-else :products="visible" :cols="3" />

        <UiPagination class="catalog__pagination" v-model="page" :total="pages" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.catalog {
  padding: 24px 0 56px;
}

.catalog__inner {
  display: flex;
  align-items: flex-start;
  gap: 32px;
}

.catalog__filters {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 256px;
  flex-shrink: 0;
}

.catalog__reset {
  align-self: flex-start;
  font-size: 14px;
  line-height: 24px;
  text-decoration: underline;
  transition: opacity 0.3s;
}

.catalog__reset:hover {
  opacity: 0.6;
}

.catalog__main {
  flex: 1;
}

.catalog__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.catalog__count {
  font-size: 16px;
  line-height: 16px;
  letter-spacing: 0.48px;
  color: #6c6c6c;
}

.catalog__number {
  margin-left: 2px;
  font-size: 20px;
  letter-spacing: 0.6px;
  color: var(--black);
}

.catalog__pagination {
  margin-top: 40px;
}

.price {
  display: flex;
  gap: 16px;
}

.price__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.price__label {
  font-size: 14px;
  line-height: 16px;
  color: #a7a7a7;
}

.price__input {
  width: 100%;
  padding: 8px 12px;
  font-family: var(--font-second);
  font-size: 15px;
  line-height: 16px;
  border: 0.5px solid #9f9f9f;
  border-radius: 3px;
  outline: none;
  transition: border-color 0.3s;
}

.price__input:focus {
  border-color: var(--black);
}
</style>
