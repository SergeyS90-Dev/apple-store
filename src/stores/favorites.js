import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref(JSON.parse(localStorage.getItem('apple-store-favorites')) || [])

  const count = computed(() => items.value.length)

  watch(
    items,
    () => {
      localStorage.setItem('apple-store-favorites', JSON.stringify(items.value))
    },
    { deep: true }
  )

  function has(id) {
    return items.value.some((product) => product.id === id)
  }

  function remove(id) {
    items.value = items.value.filter((product) => product.id !== id)
  }

  function toggle(product) {
    if (has(product.id)) {
      remove(product.id)
    } else {
      items.value.push(product)
    }
  }

  return { items, count, has, remove, toggle }
})
