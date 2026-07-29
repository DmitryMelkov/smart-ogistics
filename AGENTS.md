# AI Context - smart-ogistics

SPA для работы с грузовыми аукционами (тестовое задание). React 19, Vite, TypeScript, MUI v7, Feature-Sliced Design.

## Команды

- `npm run dev` — Vite dev server.
- `npm run build` — `tsc -b && vite build`; запускать после frontend-изменений.
- `npm run test` / `npm run test:run` — Vitest.
- `npm run lint` / `npm run lint:fix` — ESLint.
- `npm run format` / `npm run format:fix` — Prettier.
- `prepare` — Husky (pre-commit: lint-staged).

## Обязательный стек (из ТЗ)

- React + TypeScript + Vite
- TanStack Router
- TanStack Query
- React Hook Form + Zod
- MSW (моки соответствуют OpenAPI)
- Feature-Sliced Design
- Zustand — точечный клиентский UI-state
- MUI v7 — UI (паттерн как в alarta.pl / alarta.workforce.pl)
- Компоненты React: суффикс `*.component.tsx`

## Карта Проекта (FSD)

- `src/app` — провайдеры, роутер, `App.component.tsx`
- `src/pages` — страницы (orchestration): список аукционов, деталка, ставка
- `src/widgets` — составные блоки UI (фильтры, карточка, таблица ставок)
- `src/features` — пользовательские сценарии (фильтры, place-bet, prefetch)
- `src/entities` — домен: auction, bet, city
- `src/shared` — ui, api, lib, config, theme, msw

Импорты: FSD-алиасы `@app` / `@pages` / `@widgets` / `@features` / `@entities` / `@shared`. Соблюдать направление зависимостей FSD (выше → ниже, не наоборот).

## Маршруты (цель)

- `/` — список аукционов
- `/auctions/$auctionUuid` — детальная страница
- `/auctions/$auctionUuid/bets` — история ставок
- `/auctions/$auctionUuid/bet` — форма установки/изменения ставки (по ссылке)

## API

Источник правды: `openapi.auctions.v0.json` (добавить в репо, когда будет доступен).

Endpoints:

- `POST /auctions/list` — список
- `GET /auctions/{auctionUuid}` — деталка
- `GET /auctions/{auctionUuid}/bets` — ставки
- `POST /auctions/{auctionUuid}/bets` — установить ставку

Backend не пишем. MSW-store должен реально менять состояние после mutations.
Контракты OpenAPI соблюдать точно: структуры, enum, nullable, ошибки, edge cases.

## Project-Specific Правила

- Server-state — только через TanStack Query; инвалидация list/detail/bets после успешной ставки.
- UI-state (тема, локальные prefs) — Zustand; фильтры списка — URL search params (Zod + безопасные fallback) и/или localStorage.
- Формы — React Hook Form + Zod.
- Не добавлять ad hoc `fetch`/`axios` в компонентах; API-вызовы через `shared/api` / entity API.
- DB/API могут быть `snake_case`; UI-контракт держать в `camelCase` через мапперы.
- Prefetch детальной страницы по intent/hover.
- UI: loading / skeleton / empty / error обязательны; desktop + mobile.
- После успеха/ошибки ставки — toast (notistack).
- Документы сдачи: README (запуск + сценарии проверки), `AI_USAGE.md` — вести с первого дня, обновлять после этапов.

## Frontend Baseline v2026-06-11

Базовый code style совпадает по смыслу с alarta.pl / alarta.workforce.pl, адаптирован под стек ТЗ.

- Сначала читать существующий слой FSD, theme, API-клиент. Новый стиль — только если совпадает с локальным паттерном или явно нужен.
- Компоненты держать небольшими. Страница (`pages`) — orchestration; логика — в `features` / `entities` / `shared`.
- Для React использовать стрелочные функции. Для `if/else`, `for`, `while`, `switch`, `try/catch` всегда ставить фигурные скобки.
- Не использовать default export для новых или изменяемых модулей; предпочитать именованные `export`/`import`. Default export — только если обязательный контракт фреймворка.
- React-компоненты именовать с суффиксом `*.component.tsx` (требование ТЗ).
- MUI styling: `sx` для короткой локальной настройки до трёх значений; при большем объёме, `shouldForwardProp`, vendor-prefix или условном CSS — выносить в `styled`.
- Не создавать `styled`-обёртку ради одного CSS-свойства. В JSX использовать `Stack` для flex-layout и `Typography` для текста.
- Цвета, spacing, typography и surfaces брать из MUI theme tokens / `shared/theme`. Hex/rgb/rgba — только как локальный паттерн или если токенами нельзя выразить эффект.
- UI должен иметь рабочие loading/empty/error состояния, не ломать mobile/desktop responsive layout, не допускать наложения текста и controls.
- После изменения frontend-кода запускать `npm run build`; `npm run lint` — при изменениях структуры, imports, styling. Для заметных UI-изменений — Browser/local smoke, когда dev server доступен.
