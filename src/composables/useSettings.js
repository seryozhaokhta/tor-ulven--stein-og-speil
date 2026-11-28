// Настройки читателя: тема, язык интерфейса, режим «рядом».
// Страницы заранее отрисованы на сервере со значениями по умолчанию; сохранённые
// значения подхватываются в loadSettings() после монтирования, чтобы не ломать гидратацию.
import { ref, watch } from 'vue';

const KEYS = { uiLang: ['no', 'ru'], readMode: ['on', 'off'] };

const theme = ref('light');
const uiLang = ref('no');
const parallel = ref('off');
let loaded = false;

function save(key, v) {
  try { localStorage.setItem(key, v); } catch (e) { /* приватный режим */ }
}

export function loadSettings() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  theme.value = document.documentElement.getAttribute('data-theme') || 'light';
  for (const [key, allowed] of Object.entries(KEYS)) {
    try {
      const v = localStorage.getItem(key);
      if (allowed.includes(v)) ({ uiLang, readMode: parallel })[key].value = v;
    } catch (e) { /* ignore */ }
  }
  watch(theme, (t) => { document.documentElement.setAttribute('data-theme', t); save('theme', t); });
  watch(uiLang, (v) => save('uiLang', v));
  watch(parallel, (v) => save('readMode', v));
}

export function useSettings() {
  return {
    theme,
    uiLang,
    parallel,
    toggleTheme() { theme.value = theme.value === 'dark' ? 'light' : 'dark'; },
  };
}
