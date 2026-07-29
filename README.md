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

Конвенции — [`AGENTS.md`](./AGENTS.md). Использование AI — [`AI_USAGE.md`](./AI_USAGE.md).

## Маршруты

| Путь                          | Назначение         |
| ----------------------------- | ------------------ |
| `/`                           | Список аукционов   |
| `/auctions/$auctionUuid`      | Детальная карточка |
| `/auctions/$auctionUuid/bets` | История ставок     |
| `/auctions/$auctionUuid/bet`  | Форма ставки       |

Сейчас экраны — заглушки (ожидаем OpenAPI).

## Проверка

Способ: локальный `npm run dev` + ручной smoke в браузере; автопроверки — `build` / `lint` / `test:run`.

### Что проверено на текущем этапе

- [x] Проект устанавливается и запускается локально
- [x] Production build проходит
- [x] Lint / Prettier / unit smoke
- [x] Навигация по 4 маршрутам (заглушки)
- [x] Переключение light/dark темы

### Сценарии (будут закрываться по мере фич)

- [ ] Список: загрузка, пагинация, skeleton / empty / error
- [ ] Фильтры + sync с URL search params
- [ ] Prefetch деталки по hover/intent
- [ ] Деталка: данные, ограничения DTO (`can_set_bet`, hide\_\*)
- [ ] Ставки: список, empty, `hide_bets_history`
- [ ] Форма ставки: validation, success/error toast, 422
- [ ] MSW: мутации реально меняют list/detail/bets

### Ограничения сейчас

- Нет OpenAPI-схемы — API/MSW ещё не подключены
- Нет бизнес-логики и реальных данных на экранах
