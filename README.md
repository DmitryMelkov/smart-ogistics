# smart-ogistics

SPA для грузовых аукционов (тестовое задание Frontend Developer).

## Стек

React 19 · TypeScript · Vite · MUI v7 · TanStack Router · TanStack Query · Zustand · RHF + Zod · MSW · FSD

## Запуск

```bash
npm install
npm run dev
```

Сборка:

```bash
npm run build
```

Проверки:

```bash
npm run lint
npm run format
npm run test:run
```

## Структура

Feature-Sliced Design: `app` / `pages` / `widgets` / `features` / `entities` / `shared`.

Подробности для агентов и конвенции — в [`AGENTS.md`](./AGENTS.md).

## Статус

Сейчас: пустой каркас (theme, router, query, zustand UI-store, tooling).

Дальше: OpenAPI-контракты, MSW-моки, список/деталка/ставки.
