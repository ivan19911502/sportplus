# Спортивный сайт — Городская футбольная лига

Next.js (App Router) + TypeScript + Tailwind CSS + Vitest.

## Команды

- `npm run dev` — режим разработки
- `npm run lint` — ESLint
- `npm test` — тесты Vitest (`vitest run`)
- `npm run build` — сборка (`output: "standalone"`)
- `npm start` — запуск собранного приложения

Автономный сервер после сборки: `.next/standalone/server.js`
(статику копировать: `cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/`).

## Структура

- `src/app` — маршруты и корневой layout
- `src/components` — UI-компоненты
- `src/lib` — утилиты и настройки сайта
- `src/data` — статические данные лиги
