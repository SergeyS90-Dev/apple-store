<script setup>
defineProps({
  small: Boolean
})

const model = defineModel()
</script>

<template>
  <label class="search" :class="{ 'search--small': small }">
    <img class="search__icon" src="../../assets/icons/search.svg" alt="" />
    <input class="search__input" v-model="model" type="text" placeholder="Search" />
  </label>
</template>

<style scoped>
.search {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 56px;
  padding: 16px;
  background: #f5f5f5;
  border-radius: 8px;
  cursor: text;
  transition: box-shadow 0.3s;
}

.search:focus-within {
  box-shadow: 0 0 0 1px var(--line);
}

.search--small {
  height: 40px;
  padding: 8px 16px;
}

.search__icon {
  flex-shrink: 0;
}

.search__input {
  flex: 1;
  min-width: 0;
  padding: 0;
  font-size: 14px;
  line-height: 18px;
  background: transparent;
  border: none;
  outline: none;
}

.search__input::placeholder {
  color: #656565;
  opacity: 0.5;
}
</style>
