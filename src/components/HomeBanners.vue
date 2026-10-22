<script setup>
import UiButton from './ui/UiButton.vue'
</script>

<template>
  <section class="banners">
    <div class="banners__left">
      <div class="banners__wide">
        <img
          class="banners__img banners__img--ps"
          src="../assets/img/playstation.webp"
          alt=""
          width="360"
          height="328"
        />
        <div class="banners__text banners__text--wide">
          <h2 class="banners__title banners__title--wide">Playstation 5</h2>
          <p class="banners__desc">
            Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will redefine your
            PlayStation experience.
          </p>
        </div>
      </div>

      <div class="banners__squares">
        <div class="banners__square">
          <img
            class="banners__img"
            src="../assets/img/airpods-max.webp"
            alt=""
            width="104"
            height="272"
          />
          <div class="banners__text">
            <h2 class="banners__title">Apple AirPods Max</h2>
            <p class="banners__desc">Computational audio. Listen, it's powerful</p>
          </div>
        </div>
        <div class="banners__square banners__square--dark">
          <img
            class="banners__img banners__img--vision"
            src="../assets/img/vision-pro.webp"
            alt=""
            width="136"
            height="190"
          />
          <div class="banners__text">
            <h2 class="banners__title">Apple Vision Pro</h2>
            <p class="banners__desc">An immersive way to experience entertainment</p>
          </div>
        </div>
      </div>
    </div>

    <div class="banners__big">
      <div class="banners__content">
        <h2 class="banners__big-title">Macbook <em>Air</em></h2>
        <p class="banners__desc">
          The new 15-inch MacBook Air makes room for more of what you love with a spacious Liquid
          Retina display.
        </p>
        <UiButton variant="stroke" :to="{ path: '/products', query: { category: 'Компьютеры' } }"
          >Shop Now</UiButton
        >
      </div>
      <img
        class="banners__img banners__img--macbook"
        src="../assets/img/macbook-air.webp"
        alt=""
        width="292"
        height="502"
      />
    </div>
  </section>
</template>

<style scoped>
.banners {
  display: flex;
}

.banners__left,
.banners__big {
  width: 50%;
}

.banners__wide {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: 328px;
  padding: 0 48px 0 334px;
  background: var(--white);
}

.banners__squares {
  display: flex;
  height: 272px;
}

.banners__square {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 50%;
  padding: 0 48px 0 156px;
  background: #ededed;
}

.banners__square--dark {
  color: var(--white);
  background: #353535;
}

.banners__img {
  position: absolute;
  top: 0;
  left: 0;
}

.banners__img--vision {
  top: 41px;
}

.banners__img--macbook {
  top: auto;
  left: auto;
  right: 0;
  bottom: 49px;
}

.banners__text {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 160px;
}

.banners__text--wide {
  gap: 16px;
  flex: 1;
  max-width: 404px;
}

.banners__title {
  font-size: 29px;
  line-height: 40px;
}

.banners__title--wide {
  font-size: 49px;
}

.banners__desc {
  font-size: 14px;
  line-height: 24px;
  color: var(--gray);
}

.banners__big {
  position: relative;
  display: flex;
  align-items: center;
  height: 600px;
  padding-left: 56px;
  background: #ededed;
}

.banners__content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  max-width: 360px;
}

.banners__big-title {
  font-family: var(--font-second);
  font-style: normal;
  font-size: 64px;
  line-height: 56px;
}

.banners__big-title em {
  font-family: var(--font-main);
  font-style: italic;
}
</style>
