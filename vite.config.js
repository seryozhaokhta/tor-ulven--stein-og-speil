import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  ssgOptions: {
    // /author → dist/author/index.html, чтобы Vercel отдавал готовые страницы без перенаправлений
    dirStyle: 'nested',
    formatting: 'none',
  },
});
