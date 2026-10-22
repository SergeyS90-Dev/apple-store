import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { getPrice } from '../helpers'

const TAX_PERCENT = 2
const SHIPPING = 990

export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('apple-store-cart')) || [])

  const count = computed(() => items.value.reduce((sum, item) => sum + item.count, 0))
  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + getPrice(item.product) * item.count, 0)
  )
  const tax = computed(() => Math.round((subtotal.value * TAX_PERCENT) / 100))
  const shipping = computed(() => (items.value.length ? SHIPPING : 0))
  const total = computed(() => subtotal.value + tax.value + shipping.value)

  watch(
    items,
    () => {
      localStorage.setItem('apple-store-cart', JSON.stringify(items.value))
    },
    { deep: true }
  )

  function findItem(id) {
    return items.value.find((item) => item.product.id === id)
  }

  function has(id) {
    return !!findItem(id)
  }

  function add(product) {
    const item = findItem(product.id)
    if (item) {
      item.count++
    } else {
      items.value.push({ product, count: 1 })
    }
  }

  function increase(id) {
    findItem(id).count++
  }

  function decrease(id) {
    const item = findItem(id)
    if (item.count > 1) item.count--
  }

  function remove(id) {
    items.value = items.value.filter((item) => item.product.id !== id)
  }

  function clear() {
    items.value = []
  }

  return {
    items,
    count,
    subtotal,
    tax,
    shipping,
    total,
    has,
    add,
    increase,
    decrease,
    remove,
    clear
  }
})
