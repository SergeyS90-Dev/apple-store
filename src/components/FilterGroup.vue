<script setup>
import { ref, computed } from 'vue'
import UiSearch from './ui/UiSearch.vue'
import UiCheckbox from './ui/UiCheckbox.vue'

const props = defineProps({
  title: String,
  options: { type: Array, default: () => [] },
  open: Boolean
})

const selected = defineModel({ type: Array, default: () => [] })

const isOpen = ref(props.open)
const query = ref('')

const visibleOptions = computed(() =>
  props.options.filter((option) => option.value.toLowerCase().includes(query.value.toLowerCase()))
)

function toggle(value) {
  if (selected.value.includes(value)) {
    selected.value = selected.value.filter((v) => v !== value)
  } else {
    selected.value = [...selected.value, value]
  }
}
</script>

<template>
  <div class="filter">
    <button class="filter__head" @click="isOpen = !isOpen">
      <span class="filter__title">{{ title }}</span>
      <img
        class="filter__arrow"
        :class="{ 'filter__arrow--open': isOpen }"
        src="../assets/icons/expand-more.svg"
        alt=""
      />
    </button>

    <div class="filter__body" v-if="isOpen">
      <slot>
        <UiSearch v-if="options.length > 5" v-model="query" small />
        <ul class="filter__list">
          <li v-for="option in visibleOptions" :key="option.value">
            <UiCheckbox
              :label="option.value"
              :count="option.count"
              :model-value="selected.includes(option.value)"
              @update:model-value="toggle(option.value)"
            />
          </li>
        </ul>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.filter__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 12px 0;
  text-align: left;
  border-bottom: 0.5px solid var(--line);
}

.filter__title {
  font-size: 18px;
  line-height: 24px;
  letter-spacing: 0.54px;
}

.filter__arrow {
  transition: transform 0.3s;
}

.filter__arrow--open {
  transform: rotate(180deg);
}

.filter__body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px;
}

.filter__list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
