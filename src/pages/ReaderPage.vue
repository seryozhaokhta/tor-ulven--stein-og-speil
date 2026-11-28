<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useHead } from '@unhead/vue';
import TextFragment from '../components/TextFragment.vue';
import TocDrawer from '../components/TocDrawer.vue';
import no from '../data/no.json';
import ru from '../data/ru.json';
import commentary from '../data/commentary.json';
import { ui } from '../data/ui.js';
import { useSettings } from '../composables/useSettings.js';
import { tocOpen } from '../composables/useToc.js';

const props = defineProps({ lang: { type: String, required: true } });
const t = computed(() => ui[props.lang]);
const main = computed(() => (props.lang === 'ru' ? ru : no).sections);
const other = computed(() => (props.lang === 'ru' ? no : ru).sections);
const rubricKeys = no.sections.map((s) => s.title.split(' ')[0].toUpperCase());
const fid = (i) => 'f' + String(i + 1).padStart(3, '0');
const commentsFor = (i) => commentary[i] || ru.sections[i].notes || [];

const { parallel } = useSettings();
const parallelOn = computed(() => parallel.value === 'on');

useHead(computed(() => props.lang === 'ru'
  ? {
      title: 'Камень и зеркало — перевод',
      meta: [
        { name: 'description', content: 'Тур Ульвен, «Камень и зеркало» (Stein og speil, 1995): полный русский перевод с норвежским подлинником и комментарием.' },
        { property: 'og:title', content: 'Тур Ульвен — «Камень и зеркало»' },
      ],
    }
  : {
      title: 'Stein og speil — originalen',
      meta: [
        { name: 'description', content: 'Tor Ulven, «Stein og speil. Mixtum compositum» (Gyldendal, 1995): hele teksten, med russisk oversettelse.' },
        { property: 'og:title', content: 'Tor Ulven — «Stein og speil»' },
      ],
    }));

// текущий фрагмент: подсвечивается в содержании и запоминается до следующего визита
const current = ref('');
const storeKey = `pos-${props.lang}`;
let observer;
onMounted(() => {
  try { current.value = localStorage.getItem(storeKey) || ''; } catch (e) { /* ignore */ }
  observer = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      current.value = e.target.id;
      try { localStorage.setItem(storeKey, e.target.id); } catch (err) { /* ignore */ }
    }
  }, { rootMargin: '-15% 0px -75% 0px' });
  document.querySelectorAll('section.frag').forEach((el) => observer.observe(el));
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div class="layout" :class="{ wide: parallelOn, 'toc-open': tocOpen }">
    <div class="text">
      <TextFragment v-for="(s, i) in main" :key="i" :fid="fid(i)" :main="s" :other="other[i]"
        :comments="commentsFor(i)" :lang="lang" :parallel="parallelOn" :comment-label="t.showComment" />
    </div>

    <div class="side">
      <TocDrawer :sections="main" :rubric-keys="rubricKeys" :lang="lang" :labels="t" :current="current" />
    </div>

    <button class="open-toc" type="button" :aria-expanded="tocOpen" @click="tocOpen = !tocOpen">
      {{ tocOpen ? t.close : t.contents }}
    </button>
  </div>
</template>

<style scoped>
.text { max-width: 52rem; margin: 0 auto; padding: 1rem clamp(1rem, 4vw, 2rem) 7rem; min-width: 0; }
.wide .text { max-width: 76rem; }

.open-toc {
  position: fixed; left: 50%; bottom: 1.2rem; transform: translateX(-50%); z-index: 42;
  padding: .55rem 1.4rem; border: 1px solid var(--text); border-radius: .8rem;
  background: var(--bg); color: var(--text); cursor: pointer;
  font-size: .78rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase;
}
.open-toc:hover { background: var(--text); color: var(--bg); }

/* широкий экран: колонка содержания справа раскрывается и сужает текст */
@media (min-width: 900px) {
  .layout { display: flex; align-items: flex-start; }
  .text { flex: 1; transition: padding .3s ease; }
  /* overflow: clip, а не hidden: hidden ломает прилипание (sticky) панели */
  .side { flex: none; width: 0; overflow: clip; align-self: stretch; transition: width .3s ease; }
  .side > :deep(.toc) { width: 20rem; }
  .toc-open .side { width: 20rem; }
  /* кнопка остаётся по центру текстовой колонки */
  .toc-open .open-toc { left: calc((100% - 20rem) / 2); }
}
@media (max-width: 899px) {
  .toc-open .open-toc { display: none; }
}
</style>
