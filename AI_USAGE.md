# AI Usage

Документ ведётся по ходу разработки (требование ТЗ). Обновлять после заметных этапов.

## Какие части делались с AI

- Scaffold проекта (Vite/React/TS, FSD-скелет, ESLint/Prettier/Husky/Vitest).
- Базовые провайдеры: MUI theme, TanStack Query, TanStack Router, Zustand UI-store.
- Черновик `AGENTS.md` и стартовая структура репозитория.
- App shell и маршруты (список / деталка / ставки / форма ставки).
- FSD-алиасы слоёв (`@app`, `@pages`, `@shared`, …).
- UI без OpenAPI: фильтры в URL, список/карточка/деталка/ставки, форма ставки, in-memory mockDb.
- Юнит-тесты: search params, filterAuctions, bet form schema.

## Какие решения кандидат принял сам

- Zustand вместо MobX — меньше церемоний для точечного UI-state (тема и т.п.).
- MUI v7 как UI-kit: быстрый доступный интерфейс без самописной дизайн-системы.
- Code-based TanStack Router вместо file-based plugin — проще стыковать с FSD (`pages` отдельно от конфига роутера).
- Цвета только через `shared/theme/colors.ts`, theme лишь мапит токены в palette.
- createLink для MUI вместо component={Link}
- Не выдумывать openapi-схему: UI на mockDb до официального контракта.
- Экраны собирать через тонкий page → widget, чтобы search/params не расползались по UI.

## Какие AI-предложения были отклонены

- Тяжёлый Redux store «на вырост» при том, что ТЗ допускает точечный UI-state.
- Старт MSW с пустым списком handlers на каркасе.
- Глобальный CSS-reset при наличии MUI `CssBaseline`.
- Хардкод dark-цветов прямо в `muiTheme` вместо токенов.
- Общий alias `@/` вместо алиасов по слоям FSD.
- Самостоятельно invent OpenAPI как финальный контракт.

## Какие места кандидат проверял особенно внимательно

- Битые search params (`page=abc`, неверный `status`) — список не падает, есть fallback.
- Ставка: min/max/step, блок формы при `can_set_bet=false`, toast на успех/ошибку.
- После успешной ставки обновляются цена и «моя ставка» в списке и на деталке.
- Аукцион с `hide_bets_history` / скрытыми контактами — empty state и ограничения на UI.

## Какие риски остались

- Нет `openapi.auctions.v0.json` — типы/enum/поля mockDb могут разъехаться со схемой.
- MSW handlers ещё не подключены (данные через in-memory mockDb).
- multi-select `statuses` в UI упрощён (парсинг в URL есть, отдельный control — позже).

## Что бы кандидат улучшил при наличии ещё одного дня

- Codegen типов из OpenAPI и полный MSW-store с мутациями.
- E2E-smoke ключевых сценариев (список → деталка → ставка).
- Более зрелый shell и mobile-фильтры (drawer / collapse).
