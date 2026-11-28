<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppIcon from './AppIcon.vue';
import { ui } from '../data/ui.js';
import { useSettings } from '../composables/useSettings.js';

const props = defineProps({ lang: { type: String, required: true } });
const route = useRoute();
const router = useRouter();
const { theme, toggleTheme, uiLang } = useSettings();
const t = computed(() => ui[props.lang]);
const menuOpen = ref(false);
watch(() => route.fullPath, () => { menuOpen.value = false; });

// на странице текста NO/RU ведёт к тому же фрагменту на другом языке,
// на остальных страницах меняет язык интерфейса
function setLang(l) {
  if (l === props.lang) return;
  if (route.name === 'translation' || route.name === 'original') {
    router.push({ name: l === 'ru' ? 'translation' : 'original', hash: route.hash });
  } else {
    uiLang.value = l;
  }
}
</script>

<template>
  <header class="bar">
    <RouterLink to="/" class="brand">Stein og speil</RouterLink>

    <nav class="links" :class="{ open: menuOpen }">
      <RouterLink to="/">{{ t.home }}</RouterLink>
      <RouterLink to="/norwegian-original">{{ t.original }}</RouterLink>
      <RouterLink to="/translation">{{ t.translation }}</RouterLink>
    </nav>

    <div class="tools">
      <div class="lang" role="group" aria-label="Språk / Язык">
        <button type="button" :class="{ on: lang === 'no' }" :aria-pressed="lang === 'no'" @click="setLang('no')">NO</button>
        <button type="button" :class="{ on: lang === 'ru' }" :aria-pressed="lang === 'ru'" @click="setLang('ru')">RU</button>
      </div>
      <button class="icon-btn" type="button" :aria-label="theme === 'dark' ? t.themeLight : t.themeDark"
        :title="theme === 'dark' ? t.themeLight : t.themeDark" @click="toggleTheme">
        <AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" />
      </button>
      <button class="icon-btn menu" type="button" :aria-expanded="menuOpen" aria-label="Menu" @click="menuOpen = !menuOpen">
        <AppIcon :name="menuOpen ? 'close' : 'menu'" />
      </button>
    </div>
  </header>
</template>

<style scoped>
.bar {
  position: sticky; top: 0; z-index: 20;
  display: flex; align-items: center; gap: 1.2rem;
  height: var(--header-h); padding: 0 clamp(1rem, 3vw, 1.5rem);
  background: var(--bg); border-bottom: 1px solid var(--line);
  font-size: .75rem;
}
.brand { text-decoration: none; }
.links { display: flex; gap: .4rem; margin-left: auto; }
.links a {
  text-decoration: none; text-transform: uppercase; font-weight: 600; letter-spacing: .06em;
  padding: .45rem .8rem; border-radius: .3rem;
}
.links a:hover { background: var(--bg-raised); }
.links a.router-link-exact-active { background: color-mix(in srgb, var(--text) 10%, transparent); }
.tools { display: flex; align-items: center; gap: .5rem; }
.lang { display: flex; background: color-mix(in srgb, var(--text) 7%, transparent); border-radius: 1rem; padding: 3px; }
.lang button { border: 0; background: none; padding: .35rem .7rem; border-radius: .8rem; cursor: pointer; color: var(--faint); font-size: .8rem; }
.lang button.on { background: var(--bg); color: var(--text); font-weight: 700; }
.icon-btn { display: grid; place-items: center; width: 2.1rem; height: 2.1rem; border: 0; background: none; border-radius: 50%; cursor: pointer; color: var(--text); }
.icon-btn:hover { background: var(--bg-raised); }
.menu { display: none; }

@media (max-width: 720px) {
  .tools { margin-left: auto; }
  .menu { display: grid; }
  .links {
    display: none; position: absolute; top: var(--header-h); left: 0; right: 0;
    flex-direction: column; gap: 0; margin: 0; background: var(--bg); border-bottom: 1px solid var(--line);
  }
  .links.open { display: flex; }
  .links a { padding: .9rem clamp(1rem, 3vw, 1.5rem); border-radius: 0; }
}
</style>
