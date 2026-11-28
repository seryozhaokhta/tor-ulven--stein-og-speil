<script setup>
import { onMounted, ref } from 'vue';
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

// Камень и зеркало «падают» сверху. Если анимации в браузере не идут (энергосбережение,
// фоновая вкладка, некоторые встроенные браузеры), картинки всё равно показываются через 3,5 с.
const settled = ref(false);
onMounted(() => setTimeout(() => { settled.value = true; }, 3500));
</script>

<template>
  <!-- Композиция по мотивам первой версии сайта: картинки и текст в одном слое
       с mix-blend-mode: difference, поэтому камень светлеет, а заголовок меняет тон
       там, где ложится на зеркало. Зеркало крупнее камня и наезжает на него. -->
  <div class="home">
    <div class="stage">
      <div class="art" :class="{ settled }" aria-hidden="true">
        <img :src="stein" alt="" class="stein" width="1080" height="1080">
        <img :src="speil" alt="" class="speil" width="1080" height="1080" fetchpriority="high">
      </div>
      <div class="copy">
        <RouterLink to="/author" class="author">Tor Ulven</RouterLink>
        <h1>Stein og speil</h1>
        <p class="sub">mixtum compositum</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Картинки рассчитываются от экрана (svh/vw), текст — в колонке. */
.home { overflow: hidden; }

.stage {
  position: relative; z-index: 3; overflow: hidden;
  min-height: calc(100svh - var(--header-h));
  mix-blend-mode: difference; color: var(--heading);
}
.copy {
  position: relative;
  max-width: min(1600px, 86vw); margin: 0 auto;
  padding: clamp(8px, 2vw, 20px) 0;
}

.art { position: absolute; inset: 0; z-index: -1; }
.art img { position: absolute; height: auto; max-width: none; animation: drop 2s ease-in-out both; }
.stein { filter: blur(1.5px); animation-delay: 1.5s !important; }
.speil { animation-delay: 1s !important; }   /* зеркало в DOM после камня — лежит поверх него */
.art.settled img { animation: none; }
@keyframes drop { from { transform: translateY(-100%); opacity: 0; } }

/* Горизонтальный экран: композиция стоит от центра экрана.
   Камень слева, зеркало крупнее и наезжает на правую половину камня, уходя за край. */
@media (orientation: landscape) {
  .stein { width: 96svh; left: calc(50% - 80svh); top: 50%; translate: 0 -50%; }
  .speil { width: 112svh; left: calc(50% - 46svh); top: 50%; translate: 0 -46%; rotate: -6deg; }
}
/* Вертикальный экран: камень сверху за заголовком, зеркало ниже и заходит на него снизу справа. */
@media (orientation: portrait) {
  .stein { width: min(108vw, 60svh); left: -20vw; top: 5%; }
  .speil { width: min(118vw, 68svh); right: -16vw; top: 25%; rotate: -6deg; }
}

.author {
  position: relative; display: inline-block; margin: 0 0 clamp(4px, 1vw, 12px); padding: 10px 5px;
  font-size: clamp(16px, 1.3vw, 22px); text-decoration: none; color: var(--heading);
}
.author::after {
  content: ''; position: absolute; left: 0; bottom: 0; width: 100%; height: 1px; background: currentColor;
  transform: scaleX(0); transform-origin: left; transition: transform .3s ease-in-out;
}
.author:hover::after { transform: scaleX(1); }

h1 { margin: 0; font-size: clamp(64px, 13.6vw, 320px); line-height: .95; font-weight: 400; color: var(--heading); }
@media (orientation: landscape) and (max-height: 600px) { h1 { font-size: min(13.6vw, 26svh); } }

.sub {
  margin: clamp(20px, 6svh, 80px) 0 0; font-size: clamp(17px, 1.6vw, 30px); font-weight: 700;
  opacity: .5; color: var(--heading);
}
</style>
