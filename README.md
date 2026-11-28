# Tor Ulven — Stein og speil

Норвежский подлинник книги Тура Ульвена «Stein og speil. Mixtum compositum» (Gyldendal, 1995) и её русский перевод «Камень и зеркало», с комментарием.

Сайт: https://tor-ulven-stein-og-speil.vercel.app

## Как устроено

- Vue 3 + Vite, страницы заранее отрисовываются в HTML (`vite-ssg`), поэтому текст виден поисковикам и открывается без ожидания скриптов.
- `src/data/no.json`, `src/data/ru.json` — текст книги: 129 фрагментов, `sections[].body` — абзацы. Курсив размечен как `*…*`, строки стихов разделены `\n`.
- `src/data/commentary.json` — комментарий к фрагментам (номер фрагмента → список заметок); тот же, что в EPUB.
- `src/data/author.js`, `src/data/ui.js` — страница автора и строки интерфейса.
- `public/download/` — EPUB для скачивания.

## Команды

```
npm install
npm run dev      # локальный сервер с горячей перезагрузкой
npm run build    # сборка в dist/
npm run preview  # просмотр собранного сайта
```
