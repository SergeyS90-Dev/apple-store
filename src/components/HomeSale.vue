<script setup>
import UiButton from './ui/UiButton.vue'
</script>

<template>
  <section class="sale">
    <img
      class="sale__img sale__img--1"
      src="../assets/img/sale-1.webp"
      alt=""
      width="338"
      height="116"
      loading="lazy"
    />
    <img
      class="sale__img sale__img--2"
      src="../assets/img/sale-2.webp"
      alt=""
      width="184"
      height="375"
      loading="lazy"
    />
    <img
      class="sale__img sale__img--3"
      src="../assets/img/sale-3.webp"
      alt=""
      width="345"
      height="262"
      loading="lazy"
    />
    <img
      class="sale__img sale__img--4"
      src="../assets/img/sale-4.webp"
      alt=""
      width="397"
      height="201"
      loading="lazy"
    />
    <img
      class="sale__img sale__img--5"
      src="../assets/img/sale-5.webp"
      alt=""
      width="237"
      height="192"
      loading="lazy"
    />

    <div class="sale__content">
      <h2 class="sale__title">Big Summer <em>Sale</em></h2>
      <p class="sale__text">Commodo fames vitae vitae leo mauris in. Eu consequat.</p>
      <UiButton variant="white" to="/products">Shop Now</UiButton>
    </div>
  </section>
</template>

<style scoped>
.sale {
  position: relative;
  height: 448px;
  color: var(--white);
  background: linear-gradient(120.11deg, #2e2e2e 42.357%, #000 98.65%);
}

.sale__img {
  position: absolute;
}

.sale__img--1 {
  top: 0;
  left: 223px;
}

.sale__img--2 {
  top: 0;
  right: 0;
}

.sale__img--3 {
  top: 172px;
  left: 0;
}

.sale__img--4 {
  right: 0;
  bottom: 0;
}

.sale__img--5 {
  top: 3px;
  left: 39px;
}

.sale__content {
  position: absolute;
  top: 159px;
  left: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 480px;
  margin-left: -215px;
  text-align: center;
}

.sale__title {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 72px;
  line-height: 72px;
  letter-spacing: -0.72px;
}

.sale__title em {
  font-family: var(--font-main);
  font-style: italic;
}

.sale__text {
  margin-bottom: 40px;
  font-family: var(--font-second);
  font-style: normal;
  font-size: 16px;
  line-height: 32px;
  color: #787878;
}
</style>
