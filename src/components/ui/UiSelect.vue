<script setup>
defineProps({
  options: Array
})

const model = defineModel()
</script>

<template>
  <div class="select">
    <select class="select__field" v-model="model">
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.select {
  position: relative;
  display: block;
  width: 256px;
}

.select::after {
  content: '';
  position: absolute;
  top: 8px;
  right: 16px;
  width: 24px;
  height: 24px;
  background: url('../../assets/icons/chevron-down.svg') center / contain no-repeat;
  transform: rotate(180deg);
  pointer-events: none;
}

.select__field {
  width: 100%;
  height: 40px;
  padding: 8px 48px 8px 16px;
  font-family: var(--font-second);
  font-style: normal;
  font-size: 15px;
  line-height: 16px;
  letter-spacing: -0.075px;
  color: var(--black);
  background: var(--white);
  border: 0.5px solid #d4d4d4;
  border-radius: 8px;
  outline: none;
  appearance: none;
  cursor: pointer;
  transition: border-color 0.3s;
}

.select__field:hover,
.select__field:focus {
  border-color: var(--black);
}
</style>
