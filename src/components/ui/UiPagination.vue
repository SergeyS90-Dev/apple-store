<script setup>
import { computed } from 'vue'

const props = defineProps({
  total: Number
})

const page = defineModel({ type: Number })

const pages = computed(() => {
  const result = []
  for (let i = 1; i <= props.total; i++) {
    if (i === 1 || i === props.total || Math.abs(i - page.value) <= 1) {
      result.push(i)
    } else if (result[result.length - 1] !== '...') {
      result.push('...')
    }
  }
  return result
})
</script>

<template>
  <nav v-if="total > 1" class="pagination">
    <button
      class="pagination__arrow pagination__arrow--prev"
      :disabled="page === 1"
      @click="page--"
    >
      <img src="../../assets/icons/arrow.svg" alt="Previous" />
    </button>
    <div class="pagination__pages">
      <template v-for="(item, i) in pages" :key="i">
        <img
          class="pagination__dots"
          v-if="item === '...'"
          src="../../assets/icons/dots.svg"
          alt=""
        />
        <button
          class="pagination__page"
          v-else
          :class="{ 'pagination__page--active': item === page }"
          @click="page = item"
        >
          {{ item }}
        </button>
      </template>
    </div>
    <button
      class="pagination__arrow pagination__arrow--next"
      :disabled="page === total"
      @click="page++"
    >
      <img src="../../assets/icons/arrow.svg" alt="Next" />
    </button>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.pagination__arrow {
  width: 24px;
  height: 24px;
  transition: opacity 0.3s;
}

.pagination__arrow--prev {
  transform: rotate(90deg);
}

.pagination__arrow--next {
  transform: rotate(-90deg);
}

.pagination__arrow:disabled {
  opacity: 0.3;
  cursor: default;
}

.pagination__pages {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.pagination__dots {
  margin-bottom: 4px;
}

.pagination__page {
  min-width: 30px;
  padding: 4px 11px;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0.48px;
  background: var(--gray-card);
  border-radius: 5px;
  transition:
    background 0.3s,
    color 0.3s;
}

.pagination__page:hover {
  background: #e4e4e4;
}

.pagination__page--active,
.pagination__page--active:hover {
  color: var(--white);
  background: var(--black);
}
</style>
