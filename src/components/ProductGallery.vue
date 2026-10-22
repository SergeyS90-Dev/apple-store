<script setup>
import { ref } from 'vue'
import { imageUrl, onImageError } from '../helpers'

defineProps({
  images: Array,
  name: String
})

const current = ref(0)
</script>

<template>
  <div class="gallery">
    <div class="gallery__thumbs">
      <button
        class="gallery__thumb"
        v-for="(image, i) in images"
        :key="image"
        :class="{ 'gallery__thumb--active': i === current }"
        @click="current = i"
      >
        <img :src="imageUrl(image)" :alt="`${name} ${i + 1}`" @error="onImageError" />
      </button>
    </div>
    <img class="gallery__main" :src="imageUrl(images[current])" :alt="name" @error="onImageError" />
  </div>
</template>

<style scoped>
.gallery {
  display: flex;
  align-items: center;
  gap: 48px;
  width: 536px;
  flex-shrink: 0;
}

.gallery__thumbs {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.gallery__thumb {
  opacity: 0.4;
  transition: opacity 0.3s;
}

.gallery__thumb:hover,
.gallery__thumb--active {
  opacity: 1;
}

.gallery__thumb img {
  width: 75px;
  height: 93px;
  object-fit: contain;
}

.gallery__main {
  width: 413px;
  height: 516px;
  object-fit: contain;
}
</style>
