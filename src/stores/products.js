import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { getProducts } from '../api'
import { uniqueBy, productTitle } from '../helpers'

function pick(list, compare, count) {
  const available = list.filter((p) => p.is_available).sort(compare)
  return uniqueBy(available, 'name').slice(0, count)
}

export const useProductsStore = defineStore('products', () => {
  const items = ref([])
  const loading = ref(true)
  const error = ref('')
  const search = ref('')

  const found = computed(() => {
    const text = search.value.trim().toLowerCase()
    return items.value.filter((p) => productTitle(p).toLowerCase().includes(text))
  })

  const newArrivals = computed(() =>
    pick(items.value, (a, b) => b.createdAt.localeCompare(a.createdAt), 8)
  )
  const bestsellers = computed(() =>
    pick(items.value, (a, b) => b.count_review - a.count_review, 8)
  )
  const featured = computed(() => pick(items.value, (a, b) => b.rating - a.rating, 8))
  const discounts = computed(() =>
    pick(
      items.value.filter((p) => p.discount_price),
      (a, b) => b.price - b.discount_price - (a.price - a.discount_price),
      4
    )
  )

  async function fetchProducts() {
    loading.value = true
    error.value = ''
    try {
      const data = await getProducts()
      if (!Array.isArray(data)) throw new Error(data.message)
      items.value = data
    } catch (e) {
      error.value = 'Failed to load products'
    }
    loading.value = false
  }

  return {
    items,
    loading,
    error,
    search,
    found,
    newArrivals,
    bestsellers,
    featured,
    discounts,
    fetchProducts
  }
})
