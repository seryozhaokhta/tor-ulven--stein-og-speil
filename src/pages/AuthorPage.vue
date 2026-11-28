<script setup>
import { computed } from 'vue';
import { useHead } from '@unhead/vue';
import { author, bibliography } from '../data/author.js';
import { useSettings } from '../composables/useSettings.js';
import portrait from '../assets/tor-ulven.webp';

const { uiLang } = useSettings();
const a = computed(() => author[uiLang.value]);

useHead({
  title: 'Tor Ulven',
  meta: [{ name: 'description', content: 'Tor Ulven (1953–1995), norsk lyriker og prosaforfatter. Тур Ульвен — норвежский поэт и прозаик.' }],
});
</script>

<template>
  <article class="author">
    <img :src="portrait" alt="Tor Ulven" width="1280" height="720" class="portrait">
    <h1>{{ a.title }}</h1>
    <p class="lead">{{ a.lead }}</p>

    <section v-for="(s, i) in a.sections" :key="i">
      <h2>{{ s.h }}</h2>
      <p v-for="(p, k) in s.p" :key="k">{{ p }}</p>
      <blockquote v-if="s.quote">{{ s.quote }}</blockquote>
      <p v-if="s.after">{{ s.after }}</p>
      <blockquote v-if="s.quote2">{{ s.quote2 }}</blockquote>
    </section>

    <section>
      <h2>{{ a.biblioTitle }}</h2>
      <ul class="biblio">
        <li v-for="b in bibliography" :key="b[0]"><em>{{ b[0] }}</em>. {{ b[1] }}, {{ b[2] }}</li>
      </ul>
    </section>
  </article>
</template>

<style scoped>
.author { max-width: var(--measure); margin: 0 auto; padding: 2.5rem clamp(1rem, 4vw, 1.5rem) 5rem; }
.portrait { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; filter: grayscale(1); border-radius: .3rem; }
h1 { font-weight: 400; font-size: clamp(1.8rem, 5vw, 2.6rem); margin: 1.6rem 0 .4rem; }
.lead { font-family: var(--serif); font-size: 1.2rem; line-height: 1.5; color: var(--text); }
h2 { font-weight: 500; font-size: .8rem; letter-spacing: .16em; text-transform: uppercase; color: var(--muted); margin: 2.4rem 0 .6rem; }
p { font-family: var(--serif); font-size: 1.08rem; line-height: 1.62; margin: 0 0 .8rem; }
blockquote {
  font-family: var(--serif); font-style: italic; font-size: 1.05rem; line-height: 1.6;
  margin: .4rem 0 1rem; padding-left: 1rem; border-left: 2px solid var(--line); color: var(--muted);
}
.biblio { list-style: none; padding: 0; margin: 0; font-family: var(--serif); }
.biblio li { padding: .25rem 0; border-bottom: 1px solid var(--line); }
</style>
