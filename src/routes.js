export const routes = [
  { path: '/', name: 'home', component: () => import('./pages/HomePage.vue') },
  { path: '/author', name: 'author', component: () => import('./pages/AuthorPage.vue') },
  {
    path: '/translation',
    name: 'translation',
    component: () => import('./pages/ReaderPage.vue'),
    props: { lang: 'ru' },
    meta: { lang: 'ru', reader: true },
  },
  {
    path: '/norwegian-original',
    name: 'original',
    component: () => import('./pages/ReaderPage.vue'),
    props: { lang: 'no' },
    meta: { lang: 'no', reader: true },
  },
  // старые ссылки вида /translation/12 из прежнего оглавления
  { path: '/translation/:id', redirect: (to) => ({ path: '/translation', hash: '#f' + String(Number(to.params.id) + 1).padStart(3, '0') }) },
  { path: '/norwegian-original/:id', redirect: (to) => ({ path: '/norwegian-original', hash: '#f' + String(Number(to.params.id) + 1).padStart(3, '0') }) },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('./pages/NotFound.vue') },
];
