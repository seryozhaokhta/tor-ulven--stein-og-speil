<script setup>
import { useHead } from '@unhead/vue';
import stein from '../assets/stein.webp';
import speil from '../assets/speil.webp';

useHead({
  title: '',
  meta: [
    { name: 'description', content: 'Tor Ulven, «Stein og speil» (1995): den norske originalen og en fullstendig russisk oversettelse. Тур Ульвен, «Камень и зеркало»: подлинник и русский перевод.' },
    { property: 'og:title', content: 'Tor Ulven — Stein og speil' },
    { property: 'og:description', content: 'Den norske originalen og en russisk oversettelse · подлинник и русский перевод' },
    { property: 'og:image', content: 'https://tor-ulven-stein-og-speil.vercel.app/og.jpg' },
  ],
});
</script>

<template>
  <div class="home">
    <div class="art" aria-hidden="true">
      <img :src="stein" alt="" class="stein" width="1080" height="1080">
      <img :src="speil" alt="" class="speil" width="1080" height="1080" fetchpriority="high">
    </div>
    <div class="cover">
      <RouterLink to="/author" class="author">Tor Ulven</RouterLink>
      <h1>Stein og speil</h1>
      <p class="sub">mixtum compositum</p>
    </div>
  </div>
</template>

<style scoped>
.home { position: relative; overflow: hidden; min-height: calc(100svh - var(--header-h)); }
.art { position: absolute; inset: 0; pointer-events: none; }
.art img { position: absolute; height: auto; animation: drop 2s ease-in-out both; }
.stein { width: 80%; left: -25%; top: -5%; filter: blur(1.5px); animation-delay: 1.5s !important; }
.speil { width: 80%; right: -5%; top: -10%; animation-delay: 1s !important; }
@keyframes drop { from { transform: translateY(-100%); opacity: 0; } }

.cover {
  position: relative; z-index: 1; mix-blend-mode: difference; color: var(--heading);
  padding: 1.2rem clamp(1rem, 3vw, 1.5rem);
}
.author {
  display: inline-block; text-decoration: none; font-size: 1.25rem; padding: .6rem .3rem;
  background: linear-gradient(currentColor, currentColor) left bottom / 0 1px no-repeat;
  transition: background-size .3s ease-in-out;
}
.author:hover { background-size: 100% 1px; }
h1 { margin: 0; font-weight: 400; font-size: clamp(3.5rem, 16vw, 16rem); line-height: .95; }
.sub { margin: clamp(2rem, 6vw, 5rem) 0 0; font-size: clamp(1.1rem, 2.2vw, 1.6rem); font-weight: 700; opacity: .6; }

@media (max-width: 720px) {
  .stein { width: 110%; left: -20%; top: 30%; }
  .speil { width: 100%; right: -30%; top: 2%; }
}
</style>
