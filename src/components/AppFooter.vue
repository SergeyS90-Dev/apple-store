<script setup>
import twitterIcon from '../assets/icons/twitter.svg'
import facebookIcon from '../assets/icons/facebook.svg'
import tiktokIcon from '../assets/icons/tiktok.svg'
import instagramIcon from '../assets/icons/instagram.svg'

const menu = [
  {
    title: 'Services',
    links: [
      'Bonus program',
      'Gift cards',
      'Credit and payment',
      'Service contracts',
      'Non-cash account',
      'Payment'
    ]
  },
  {
    title: 'Assistance to the buyer',
    links: [
      'Find an order',
      'Terms of delivery',
      'Exchange and return of goods',
      'Guarantee',
      'Frequently asked questions',
      'Terms of use of the site'
    ]
  }
]

const socials = [
  { name: 'Twitter', icon: twitterIcon },
  { name: 'Facebook', icon: facebookIcon },
  { name: 'TikTok', icon: tiktokIcon },
  { name: 'Instagram', icon: instagramIcon }
]
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__info">
        <div class="footer__about">
          <RouterLink to="/">
            <img src="../assets/icons/logo-white.svg" alt="cyber" />
          </RouterLink>
          <p class="footer__text">
            We are a residential interior design firm located in Portland. Our boutique-studio
            offers more than
          </p>
        </div>

        <nav class="footer__nav">
          <div class="footer__section" v-for="section in menu" :key="section.title">
            <h3 class="footer__title">{{ section.title }}</h3>
            <ul class="footer__links">
              <li v-for="link in section.links" :key="link">
                <a class="footer__link" href="#">{{ link }}</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <ul class="footer__socials">
        <li v-for="social in socials" :key="social.name">
          <a class="footer__social" href="#">
            <img :src="social.icon" :alt="social.name" width="16" height="16" />
          </a>
        </li>
      </ul>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 104px 0;
  color: var(--white);
  background: var(--black);
}

.footer__info {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  min-height: 256px;
}

.footer__about {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 384px;
}

.footer__text {
  font-size: 14px;
  line-height: 1.705;
  color: #cfcfcf;
}

.footer__nav {
  display: flex;
  gap: 32px;
  width: 623px;
  font-family: var(--font-second);
  font-style: normal;
}

.footer__section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.footer__title {
  font-size: 16px;
  line-height: 16px;
}

.footer__links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer__link {
  font-size: 14px;
  line-height: 32px;
  color: #cfcfcf;
  transition: color 0.3s;
}

.footer__link:hover {
  color: var(--white);
}

.footer__socials {
  display: flex;
  justify-content: space-between;
  width: 173px;
  margin-top: 24px;
}

.footer__social {
  display: block;
  transition: opacity 0.3s;
}

.footer__social:hover {
  opacity: 0.6;
}
</style>
