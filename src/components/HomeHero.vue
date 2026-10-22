<script setup>
import UiButton from './ui/UiButton.vue'
</script>

<template>
  <section class="hero">
    <div class="container hero__inner">
      <div class="hero__content">
        <p class="hero__subtitle">Pro.Beyond.</p>
        <h1 class="hero__title">iPhone 14 Pro</h1>
        <p class="hero__text">Created to change everything for the better. For everyone</p>
        <UiButton variant="white" :to="{ path: '/products', query: { category: 'Смартфоны' } }"
          >Shop Now</UiButton
        >
      </div>
      <img
        class="hero__image"
        src="../assets/img/hero-iphone.webp"
        alt="iPhone 14 Pro"
        width="406"
        height="632"
      />
    </div>
  </section>
</template>

<style scoped>
.hero {
  color: var(--white);
  background: #211c24;
}

.hero__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 632px;
}

.hero__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  flex: 1;
  min-width: 400px;
}

.hero__subtitle {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 25px;
  line-height: 32px;
  opacity: 0.4;
}

.hero__title {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 96px;
  line-height: 72px;
  letter-spacing: -0.96px;
}

.hero__text {
  font-size: 18px;
  line-height: 24px;
  color: var(--gray);
}

.hero__image {
  flex-shrink: 0;
  align-self: flex-end;
}
</style>
