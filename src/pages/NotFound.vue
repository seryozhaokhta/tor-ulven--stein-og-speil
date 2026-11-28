<script setup>
import { useHead } from '@unhead/vue';
useHead({ title: '404', meta: [{ name: 'robots', content: 'noindex' }] });
</script>

<template>
  <div class="nf">
    <h1>404</h1>
    <p>Speilet røper alt, steinen ingenting.</p>
    <p class="ru">Зеркало выдаёт всё, камень — ничего.</p>
    <RouterLink to="/">Stein og speil</RouterLink>
  </div>
</template>

<style scoped>
.nf { max-width: var(--measure); margin: 0 auto; padding: 5rem 1.5rem; text-align: center; }
h1 { font-weight: 400; font-size: 4rem; margin: 0 0 1rem; }
p { font-family: var(--serif); font-style: italic; margin: 0 0 .3rem; }
.ru { color: var(--muted); margin-bottom: 2rem; }
</style>
