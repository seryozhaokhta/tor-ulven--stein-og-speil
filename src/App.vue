<script setup>
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useHead } from '@unhead/vue';
import SiteHeader from './components/SiteHeader.vue';
import { useSettings, loadSettings } from './composables/useSettings.js';

onMounted(loadSettings);

const route = useRoute();
const { uiLang } = useSettings();
// язык страницы: у текстов — язык текста, у остальных — выбранный язык интерфейса
const lang = computed(() => route.meta.lang || uiLang.value);

useHead({
  htmlAttrs: { lang: computed(() => (lang.value === 'ru' ? 'ru' : 'nb')) },
  titleTemplate: (t) => (t ? `${t} — Tor Ulven, «Stein og speil»` : 'Tor Ulven — Stein og speil'),
  meta: [{ name: 'theme-color', content: '#e9e9e9' }],
});
</script>

<template>
  <a class="skip" href="#main">{{ lang === 'ru' ? 'К тексту' : 'Til innholdet' }}</a>
  <SiteHeader :lang="lang" />
  <main id="main">
    <RouterView />
  </main>
</template>

<style>
.skip {
  position: absolute; left: .5rem; top: -3rem; z-index: 100;
  background: var(--text); color: var(--bg); padding: .4rem .8rem; border-radius: .4rem;
}
.skip:focus { top: .5rem; }
</style>
