<!-- Один фрагмент книги. По умолчанию — только текст, как в книге.
     В режиме «рядом» под каждым абзацем (или в соседней колонке) — тот же абзац на другом языке. -->
<script setup>
import { ref } from 'vue';
import { splitItalics } from '../utils/italics.js';

const props = defineProps({
  fid: { type: String, required: true },
  main: { type: Object, required: true },
  other: { type: Object, required: true },
  comments: { type: Array, default: () => [] },
  lang: { type: String, required: true },
  parallel: { type: Boolean, default: false },
  commentLabel: { type: String, required: true },
});

const commentOpen = ref(false);
const otherLang = props.lang === 'ru' ? 'nb' : 'ru';
const cls = (p) => ({ verse: p.includes('\n'), dlg: /^[XYZÆ] /.test(p) });
</script>

<template>
  <section :id="fid" class="frag" :class="{ parallel }">
    <h2>{{ main.title }}</h2>
    <p class="sub">
      <span v-if="main.subtitle">{{ main.subtitle }}</span>
      <button v-if="comments.length" class="note-btn" type="button" :aria-expanded="commentOpen"
        :aria-controls="`${fid}-c`" :title="commentLabel" @click="commentOpen = !commentOpen">прим.</button>
    </p>

    <div v-if="commentOpen" :id="`${fid}-c`" class="comment" lang="ru">
      <p v-for="(c, k) in comments" :key="k">{{ c }}</p>
    </div>

    <div class="body">
      <div v-for="(p, k) in main.body" :key="k" class="row">
        <p :class="cls(p)"><template v-for="(part, j) in splitItalics(p)" :key="j"><em v-if="part.italic">{{ part.text }}</em><template v-else>{{ part.text }}</template></template></p>
        <p v-if="parallel && other.body[k]" class="other" :class="cls(other.body[k])" :lang="otherLang"><template v-for="(part, j) in splitItalics(other.body[k])" :key="j"><em v-if="part.italic">{{ part.text }}</em><template v-else>{{ part.text }}</template></template></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.frag { padding: 3.2rem 0 2.4rem; border-top: 1px solid var(--line); }
.frag:first-child { border-top: 0; padding-top: 1rem; }

h2 { margin: 0; font-size: 1.5rem; font-weight: 700; letter-spacing: .01em; color: var(--heading); }
.sub { margin: .15rem 0 1.4rem; font-size: 1.2rem; color: var(--heading); min-height: 0; }
.sub:empty { display: none; }

.note-btn {
  margin-left: .6rem; padding: .1rem .5rem; border: 1px solid currentColor; border-radius: 1rem;
  background: none; color: var(--heading); font-size: .7rem; letter-spacing: .05em; cursor: pointer;
  vertical-align: .2em; line-height: 1.3;
}
.note-btn:hover, .note-btn[aria-expanded="true"] { color: var(--text); }

.comment { margin: 0 0 1.6rem; padding: 0 0 0 1rem; border-left: 2px solid var(--line); color: var(--muted); font-size: .92rem; }
.comment p { margin: 0 0 .6rem; max-width: 46rem; }

.body p { margin: 0 0 1rem; line-height: 1.6; max-width: 750px; }
.body p.verse { white-space: pre-line; margin-bottom: 1.1rem; }
.body p.dlg { padding-left: 1.2em; text-indent: -1.2em; }

.body p.other { color: var(--muted); }

/* «рядом»: на широком экране две колонки, на узком — подлинник под абзацем */
@media (min-width: 900px) {
  .parallel .row { display: grid; grid-template-columns: 1fr 1fr; column-gap: 3rem; }
  .parallel .body p { max-width: none; }
}
@media (max-width: 899px) {
  .parallel .body p.other { margin-top: -.6rem; padding-left: .9rem; border-left: 2px solid var(--line); }
}
</style>
