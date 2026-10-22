<script setup>
import { computed } from 'vue'
import starIcon from '../../assets/icons/star.svg'
import starHalfIcon from '../../assets/icons/star-half.svg'

const props = defineProps({
  rating: Number
})

const stars = computed(() =>
  [1, 2, 3, 4, 5].map((n) => {
    if (props.rating >= n) return 'full'
    if (props.rating >= n - 0.5) return 'half'
    return 'empty'
  })
)
</script>

<template>
  <div class="rating">
    <span class="rating__star" v-for="(star, i) in stars" :key="i">
      <img
        :class="{ 'rating__img--empty': star === 'empty' }"
        :src="star === 'half' ? starHalfIcon : starIcon"
        alt=""
        width="19"
        height="18"
      />
    </span>
  </div>
</template>

<style scoped>
.rating {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.rating__star {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}

.rating__img--empty {
  opacity: 0.25;
}
</style>
