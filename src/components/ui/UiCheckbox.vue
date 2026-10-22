<script setup>
defineProps({
  label: String,
  count: Number
})

const model = defineModel({ type: Boolean })
</script>

<template>
  <label class="checkbox">
    <input class="checkbox__input" v-model="model" type="checkbox" />
    <span class="checkbox__box"></span>
    <span class="checkbox__label">
      {{ label }}
      <span class="checkbox__count">{{ count }}</span>
    </span>
  </label>
</template>

<style scoped>
.checkbox {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.checkbox__input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.checkbox__box {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border: 0.5px solid #d3d3d3;
  border-radius: 3px;
  transition:
    background 0.3s,
    border-color 0.3s;
}

.checkbox:hover .checkbox__box {
  border-color: var(--black);
}

.checkbox__input:checked + .checkbox__box {
  background: url('../../assets/icons/checkbox-checked.svg') center / cover no-repeat;
  border-color: var(--black);
}

.checkbox__label {
  font-size: 15px;
  line-height: 24px;
}

.checkbox__count {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 12px;
  color: #929292;
}
</style>
