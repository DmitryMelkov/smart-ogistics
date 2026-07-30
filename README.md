# smart-ogistics

SPA для грузовых аукционов (тестовое задание Frontend Developer).

## Стек

React 19 · TypeScript · Vite · MUI v7 · TanStack Router · TanStack Query · Zustand · RHF + Zod · MSW · FSD

## Запуск

```bash
npm install
npm run dev
```

В DEV поднимается MSW worker с handlers по `public/openapi.auctions.v0.json` (base `/api/v1`).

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

OpenAPI-схема: [`public/openapi.auctions.v0.json`](./public/openapi.auctions.v0.json).

## Маршруты

| Путь                          | Назначение                       |
| ----------------------------- | -------------------------------- |
| `/`                           | Список аукционов + фильтры в URL |
| `/auctions/$auctionUuid`      | Детальная карточка               |
| `/auctions/$auctionUuid/bets` | История ставок                   |
| `/auctions/$auctionUuid/bet`  | Форма ставки                     |

`auctionUuid` = `main.order_uid` из OpenAPI.

## Проверка

Авто: `npm run build` / `lint` / `test:run`. Ручной smoke после `npm run dev`:

1. **Список** — skeleton → карточки; фильтр по городу/типу/статусу; URL обновляется; битый `?status=foo` не валит страницу.
2. **Prefetch** — hover на карточке, затем «Открыть» (данные уже в кэше).
3. **Деталка CRG-1001** — секции, цены с/без НДС, «Изменить ставку» активна.
4. **Деталка CRG-1003** — контакты скрыты, ставка недоступна, история ставок скрыта.
5. **Ставки CRG-1001** — таблица, «Мой перевозчик (я)»; CRG-1002 — toggle «Включая отменённые».
6. **Ставка** — валидный price → toast success, цена/«моя ставка» обновились в list+detail; неверный step/min → toast 422.
7. **Тема** — переключение light/dark; DatePicker в dark theme корректный.

### Ограничения

- Нет реального backend — только MSW
- Multi-select `statuses` парсится из URL, отдельный multi-control в UI не выведен
- Расширенные фильтры OpenAPI (вес, избранное, customer, sort, …) не в UI
