<script setup>
defineProps({
  to: [String, Object],
  variant: { type: String, default: 'fill' },
  small: Boolean
})
</script>

<template>
  <RouterLink v-if="to" class="btn" :class="[`btn--${variant}`, { 'btn--small': small }]" :to="to">
    <slot />
  </RouterLink>
  <button v-else class="btn" :class="[`btn--${variant}`, { 'btn--small': small }]" type="button">
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 15px 55px;
  font-size: 16px;
  line-height: 24px;
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: 6px;
  transition:
    background 0.3s,
    color 0.3s,
    border-color 0.3s;
}

.btn--small {
  padding: 11px 63px;
  font-size: 14px;
  border-radius: 8px;
}

.btn--fill {
  color: var(--white);
  background: var(--black);
  border-color: var(--black);
}

.btn--fill:hover {
  background: #333;
  border-color: #333;
}

.btn--stroke {
  color: var(--black);
  border-color: var(--black);
}

.btn--stroke:hover {
  color: var(--white);
  background: var(--black);
}

.btn--white {
  color: var(--white);
  border-color: var(--white);
}

.btn--white:hover {
  color: var(--black);
  background: var(--white);
}

.btn:disabled {
  opacity: 0.4;
  cursor: default;
  pointer-events: none;
}
</style>
