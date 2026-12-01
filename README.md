# Спортивный сайт — Городская футбольная лига

Сайт любительской футбольной лиги: расписание и результаты матчей, турнирная
таблица, команды и новости. Данные — статические моки в `src/data`.

Стек: Next.js (App Router, `output: "standalone"`) + TypeScript + Tailwind CSS + Vitest.

## Требования

- Node.js 24 LTS (подойдёт и новее, минимум 20.9) и npm
- Для запуска в контейнере — Docker с плагином Compose

## Установка

```bash
npm ci
```

## Разработка

```bash
npm run dev        # http://localhost:3000
```

## Проверки

```bash
npm test           # тесты Vitest (vitest run)
npm run lint       # ESLint
npm run build      # продакшен-сборка в .next/standalone
```

## Запуск standalone-сборки

После `npm run build` скопируйте статику и `public` рядом с сервером
(так же, как это делает `Dockerfile`) и запустите `server.js`:

```bash
cp -r .next/static .next/standalone/.next/static
cp -r public .next/standalone/public
PORT=3000 node .next/standalone/server.js   # http://localhost:3000
```

## Запуск в Docker

```bash
docker compose up -d --build   # сборка образа и запуск в фоне
```

Сайт будет доступен по адресу <http://192.168.1.120:3200>. Порт открыт только на
сетевом интерфейсе с IP `192.168.1.120`: этот адрес должен быть у хоста, иначе
`docker compose up` завершится ошибкой bind. Если у хоста другой IP, поправьте
строку `ports` в `docker-compose.yml`. Состояние контейнера и healthcheck:
`docker compose ps`.

Остановка:

```bash
docker compose down
```

Образ многоэтапный (`deps` → `builder` → `runner` на `node:24-alpine`), в
рантайме процесс работает от непривилегированного пользователя `nextjs` (uid 1001).

## Структура проекта

```
src/
  app/          маршруты: /, /matches, /standings, /teams, /teams/[slug], /news, /news/[slug], 404
  components/   UI-компоненты (карточка матча, таблица, карточка новости, форма команды, фильтры)
  data/         моки: teams.json, matches.json, news.json
  lib/          доменная логика: турнирная таблица, фильтры матчей, селекторы данных, форматирование
  proxy.ts      404 для неизвестных slug команд и новостей
public/         статические файлы
Dockerfile, docker-compose.yml, .dockerignore
```

Тесты лежат рядом с кодом (`*.test.ts(x)`).

## Правила турнирной таблицы

- Учитываются только сыгранные матчи (`status: "played"` со счётом);
  запланированные игнорируются.
- Очки: победа — 3, ничья — 1, поражение — 0.
- Порядок мест:
  1. очки;
  2. разница забитых и пропущенных мячей;
  3. забитые мячи;
  4. при полном равенстве — название команды по алфавиту (русская сортировка).
- Форма команды — результаты последних 5 сыгранных матчей, от новых к старым.
