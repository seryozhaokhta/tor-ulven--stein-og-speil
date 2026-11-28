<!-- Содержание. Открывается кнопкой «Содержание».
     На широком экране — колонка справа, которая сужает текст, а не перекрывает его.
     На телефоне — панель справа поверх текста.
     Сверху — поиск по названиям и фильтр по рубрикам, под ним — режим «рядом» и EPUB. -->
<script setup>
import { computed, onBeforeUnmount, ref, watch, nextTick } from 'vue';
import AppIcon from './AppIcon.vue';
import { tocOpen } from '../composables/useToc.js';
import { useSettings } from '../composables/useSettings.js';

const props = defineProps({
  sections: { type: Array, required: true },
  rubricKeys: { type: Array, required: true },   // UTSTILLING / KONSERT / FORESTILLING / MELLOMSPILL
  lang: { type: String, required: true },
  labels: { type: Object, required: true },
  current: { type: String, default: '' },
});

const { parallel } = useSettings();
const list = ref(null);
const query = ref('');
const rubric = ref('');
const fid = (i) => 'f' + String(i + 1).padStart(3, '0');

const items = computed(() => {
  const q = query.value.trim().toLowerCase();
  return props.sections
    .map((s, i) => ({ s, i, key: props.rubricKeys[i] }))
    .filter(({ s, key }) => (!rubric.value || key === rubric.value)
      && (!q || (s.title + ' ' + (s.subtitle || '')).toLowerCase().includes(q)));
});

function setRubric(k) { rubric.value = rubric.value === k ? '' : k; }

// держим текущий фрагмент в поле зрения списка, пока читатель прокручивает текст
watch(() => props.current, async (id) => {
  await nextTick();
  const el = list.value?.querySelector(`[data-id="${id}"]`);
  if (el && !list.value.matches(':hover')) el.scrollIntoView({ block: 'nearest' });
});

function onKey(e) { if (e.key === 'Escape') tocOpen.value = false; }
watch(tocOpen, async (open) => {
  if (typeof window === 'undefined') return;
  if (open) {
    window.addEventListener('keydown', onKey);
    await nextTick();
    list.value?.querySelector('.current')?.scrollIntoView({ block: 'center' });
  } else {
    window.removeEventListener('keydown', onKey);
  }
});
onBeforeUnmount(() => {
  tocOpen.value = false;
  if (typeof window !== 'undefined') window.removeEventListener('keydown', onKey);
});
</script>

<template>
  <div class="scrim" :class="{ open: tocOpen }" @click="tocOpen = false"></div>
  <nav class="toc" :class="{ open: tocOpen }" :aria-label="labels.contents">
    <div class="grip" aria-hidden="true"></div>
    <div class="head">
      <h2>{{ labels.contents }}</h2>
      <button class="close" type="button" :aria-label="labels.close" @click="tocOpen = false"><AppIcon name="close" /></button>
    </div>

    <div class="tools">
      <input v-model="query" class="search" type="search" :placeholder="labels.search" :aria-label="labels.search">
      <div class="chips" role="group">
        <button v-for="(name, k) in labels.rubrics" :key="k" type="button" class="chip"
          :aria-pressed="rubric === k" @click="setRubric(k)">{{ name }}</button>
      </div>
    </div>

    <ol ref="list" class="list">
      <li v-for="{ s, i } in items" :key="i">
        <RouterLink :to="{ hash: '#' + fid(i) }" :data-id="fid(i)" :class="{ current: current === fid(i) }"
          @click="tocOpen = false">
          <span class="t">{{ s.title }}</span>
          <span v-if="s.subtitle" class="s">{{ s.subtitle }}</span>
        </RouterLink>
      </li>
      <li v-if="!items.length" class="empty">{{ labels.nothing }}</li>
    </ol>

    <div class="foot">
      <label class="switch">
        <input type="checkbox" :checked="parallel === 'on'" @change="parallel = $event.target.checked ? 'on' : 'off'">
        <span>{{ labels.parallel }}</span>
      </label>
      <a v-if="lang === 'ru'" class="dl" href="/download/ulven-kamen-i-zerkalo.epub" download>
        <AppIcon name="download" /> {{ labels.epub }}
      </a>
    </div>
  </nav>
</template>

<style scoped>
.toc { display: flex; flex-direction: column; background: var(--bg); font-size: .85rem; }
.head { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.1rem .4rem; }
.head h2 { margin: 0; font-size: 1.1rem; font-weight: 700; color: var(--heading); }
.close { border: 0; background: none; cursor: pointer; color: var(--muted); padding: .3rem; }
.tools { padding: .2rem 1.1rem .7rem; border-bottom: 1px solid var(--line); }
.search {
  width: 100%; padding: .5rem .7rem; border: 1px solid var(--line); border-radius: .5rem;
  background: var(--bg-raised); color: var(--text); font: inherit;
}
.search:focus { outline: 2px solid var(--text); outline-offset: -1px; }
.chips { display: flex; flex-wrap: wrap; gap: .35rem; margin-top: .55rem; }
.chip {
  padding: .2rem .6rem; border: 1px solid var(--line); border-radius: 1rem; background: none;
  font-size: .72rem; color: var(--muted); cursor: pointer;
}
.chip[aria-pressed="true"] { background: var(--text); border-color: var(--text); color: var(--bg); }
.list { list-style: none; margin: 0; padding: .3rem 0; overflow-y: auto; flex: 1; overscroll-behavior: contain; }
.list a { display: block; text-decoration: none; padding: .32rem 1.1rem; border-left: 2px solid transparent; }
.list a:hover { background: var(--bg-raised); }
.list a.current { border-left-color: var(--text); background: var(--bg-raised); }
.t { display: block; font-weight: 600; font-size: .8rem; letter-spacing: .02em; }
.s { display: block; color: var(--muted); font-size: .8rem; }
.empty { padding: 1rem 1.1rem; color: var(--muted); }
.foot { display: flex; flex-direction: column; gap: .55rem; padding: .8rem 1.1rem 1rem; border-top: 1px solid var(--line); }
.switch { display: flex; align-items: center; gap: .55rem; cursor: pointer; }
.switch input { width: 1rem; height: 1rem; accent-color: var(--text); margin: 0; }
.dl { display: inline-flex; align-items: center; gap: .45rem; text-decoration: none; color: var(--muted); }
.dl:hover { color: var(--text); }
.dl :deep(svg) { width: 16px; height: 16px; }
.scrim { display: none; }

/* Широкий экран: панель справа в потоке страницы — она не перекрывает текст, а сужает его.
   Сама ширина колонки анимируется в ReaderPage.vue. */
@media (min-width: 900px) {
  .toc {
    position: sticky; top: var(--header-h); height: calc(100vh - var(--header-h));
    width: 20rem; border-left: 1px solid var(--line);
  }
  .grip { display: none; }
}

/* Узкий экран: места на две колонки нет — панель выезжает справа поверх текста */
@media (max-width: 899px) {
  .scrim {
    display: block; position: fixed; inset: 0; z-index: 40; background: rgba(0, 0, 0, .3);
    opacity: 0; pointer-events: none; transition: opacity .2s;
  }
  .scrim.open { opacity: 1; pointer-events: auto; }
  .toc {
    position: fixed; top: 0; right: 0; bottom: 0; z-index: 41; width: min(20rem, 88vw);
    border-left: 1px solid var(--line); box-shadow: -8px 0 30px rgba(0, 0, 0, .12);
    transform: translateX(105%); transition: transform .28s ease; visibility: hidden;
  }
  .toc.open { transform: none; visibility: visible; }
  .grip { display: none; }
}
</style>
