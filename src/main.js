import { ViteSSG } from 'vite-ssg';
import App from './App.vue';
import { routes } from './routes.js';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/inter/wght-italic.css';
import './styles/base.css';

export const createApp = ViteSSG(App, {
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved;
    if (to.hash) return { el: to.hash, top: 64, behavior: from.path === to.path ? 'smooth' : 'auto' };
    return { top: 0 };
  },
});
