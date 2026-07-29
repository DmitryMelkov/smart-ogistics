# smart-ogistics

SPA для грузовых аукционов (тестовое задание Frontend Developer).

## Стек

React 19 · TypeScript · Vite · MUI v7 · TanStack Router · TanStack Query · Zustand · RHF + Zod · MSW · FSD

## Запуск

```bash
npm install
npm run dev
```

Сборка и проверки:

```bash
npm run build
npm run lint
npm run format
npm run test:run
```

## Структура

Feature-Sliced Design: `app` / `pages` / `widgets` / `features` / `entities` / `shared`.

Конвенции — [`AGENTS.md`](./AGENTS.md). Использование AI — [`AI_USAGE.md`](./AI_USAGE.md).

## Маршруты

| Путь                          | Назначение                       |
| ----------------------------- | -------------------------------- |
| `/`                           | Список аукционов + фильтры в URL |
| `/auctions/$auctionUuid`      | Детальная карточка               |
| `/auctions/$auctionUuid/bets` | История ставок                   |
| `/auctions/$auctionUuid/bet`  | Форма ставки                     |

## Проверка

Способ: локальный `npm run dev` + ручной smoke; автопроверки — `build` / `lint` / `test:run`.

### Что проверено

- [x] Установка и локальный запуск
- [x] Production build / lint / unit-тесты
- [x] Список: loading skeleton, empty, фильтры → URL, пагинация
- [x] Prefetch деталки по hover карточки
- [x] Деталка: секции, hide contacts/history flags на демо-данных
- [x] Ставки: таблица / empty / hide_bets_history
- [x] Форма ставки: Zod validation, toast, обновление мок-данных
- [x] Переключение light/dark темы

### Ограничения

- Нет официального `openapi.auctions.v0.json` — модели черновые
- Вместо MSW пока in-memory `mockDb` (под замену на MSW handlers)
- Полный multi-select `statuses` в UI ещё не выведен отдельным контролом
