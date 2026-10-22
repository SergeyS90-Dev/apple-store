<script setup>
defineProps({
  value: Number
})

defineEmits(['minus', 'plus'])
</script>

<template>
  <div class="counter">
    <button class="counter__btn" :disabled="value <= 1" @click="$emit('minus')">
      <img src="../../assets/icons/minus.svg" alt="Decrease" />
    </button>
    <span class="counter__value">{{ value }}</span>
    <button class="counter__btn" @click="$emit('plus')">
      <img src="../../assets/icons/plus.svg" alt="Increase" />
    </button>
  </div>
</template>

<style scoped>
.counter {
  display: flex;
  align-items: center;
  gap: 8px;
}

.counter__btn {
  border-radius: 4px;
  transition: opacity 0.3s;
}

.counter__btn:hover {
  opacity: 0.5;
}

.counter__btn:disabled {
  opacity: 1;
  cursor: default;
}

.counter__value {
  padding: 8px 16px;
  font-size: 16px;
  line-height: 16px;
  text-align: center;
  border: 0.5px solid #d9d9d9;
  border-radius: 4px;
}
</style>
