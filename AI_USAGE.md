# AI Usage

Документ ведётся по ходу разработки (требование ТЗ). Обновлять после заметных этапов.

## Какие части делались с AI

- Scaffold проекта (Vite/React/TS, FSD-скелет, ESLint/Prettier/Husky/Vitest).
- Базовые провайдеры: MUI theme, TanStack Query, TanStack Router, Zustand UI-store.
- Черновик `AGENTS.md` и стартовая структура репозитория.
- App shell и маршруты (список / деталка / ставки / форма ставки).
- FSD-алиасы слоёв (`@app`, `@pages`, `@shared`, …).
- Выравнивание под `openapi.auctions.v0.json`: DTO-типы, мапперы, MSW store/handlers, HTTP-клиент `/api/v1`.
- UI: VAT-пары цен, toggle `all` на ставках, enum’ы OpenAPI, ключевые фильтры ТЗ.
- Юнит-тесты: search params, filterAuctionList/toApiListRequest, bet form schema.

## Какие решения кандидат принял сам

- Zustand вместо MobX — меньше церемоний для точечного UI-state (тема и т.п.).
- MUI v7 как UI-kit без макетов: общая палитра в `shared/theme/colors.ts` → маппинг в MUI `palette` (`muiTheme`); короткие правки через `sx` (до ~3 свойств), остальное — `styled` от theme-токенов (без сырых hex в компонентах).
- Code-based TanStack Router + `createLink` для MUI — проще стыковать с FSD, без `component={Link}`-хаков.
- Экраны через тонкий page → widget (orchestration отдельно от UI-блоков).
- **Типы API вручную** по OpenAPI, без codegen — быстрее на тестовом объёме; риск рассинхрона со схемой принят осознанно.
- **Плоский UI-контракт + mappers** (`snake_case`/nested DTO → `camelCase`); в компоненты не тащим сырой OpenAPI-shape.
- **Тонкий `fetch`-клиент** (`shared/api/http.ts`) без axios — в ТЗ отдельного HTTP-клиента нет, хватает обёртки + TanStack Query.
- **MSW только в DEV**; seed в форме полного контракта, UI использует нужное подмножество полей.
- **`auctionUuid` = `main.order_uid`** (path format uuid в OpenAPI).
- **Auth:** в ТЗ/OpenAPI для web нет сценария логина — MSW не отдаёт 401, считаем «уже авторизован».
- **`setBet` 200:** схемы тела нет → ответ `{}`, UI делает toast + invalidate list/detail/bets.
- **Фильтры:** только ключевые из ТЗ (`cargo_num`, status/statuses, `auc_type`, города, даты погрузки, `is_available`/`is_bidder`, цена); остальной `AuctionListRequest` не тащим в UI.
- **Маппинг статусов:** UI-статус аукциона (строковый enum OpenAPI) → в request поле `statuses` как числовые коды 1–8. Поле OpenAPI `status` (торговый статус) в URL-фильтрах не дублируем — на карточке показываем `status_mobile`.
- **Цены:** везде показываем пару «с НДС / без НДС».
- **`GET .../bets?all`:** toggle «включая отменённые»; без `all` скрываем `is_rejected` / с `cancel_reason`.
- **`hide_bets_history`:** в `BetListResponse` флага нет — читаем из detail; MSW при скрытии отдаёт пустой `bets`.
- **Текущий пользователь в моке:** `CURRENT_ORGANIZATION_ID = 14` для пометки «моя ставка».

## Какие AI-предложения были отклонены

- Сразу codegen типов + UI-контролы на **весь** `AuctionListRequest` (десятки фильтров вне ТЗ).
- Прокидывать nested OpenAPI DTO прямо в компоненты без UI-мапперов.
- Тянуть axios / отдельный «SDK-клиент» при четырёх endpoint’ах и наличии тонкого `fetch`.
- Полный OAuth/401 UX только потому что в схеме есть `401 Unauthorized`.
- File-based TanStack Router plugin вместо code-based роутера под FSD `pages`.
- Самостоятельно invent OpenAPI как финальный контракт до появления `openapi.auctions.v0.json`.
- Раздуть таблицу ставок (sort/filter/virtualization/pagination), хотя в OpenAPI у bets только `all`.

## Какие места кандидат проверял особенно внимательно

- **Контракт list:** URL-фильтры → `toApiListRequest` → `POST /auctions/list` (в т.ч. `statuses` как коды, `per_page`); битые search params не валят страницу.
- **Список → деталка:** prefetch по hover, `auctionUuid` = `order_uid`, loading/empty/error.
- **Деталка / флаги DTO:** `can_set_bet`, `hide_bets_history`, `hide_points_address_and_contacts`, `no_view_cargo_price` — UI и CTA ведут себя соответственно (в т.ч. CRG-1003).
- **Ставка end-to-end:** Zod min/max/step, блок формы при `can_set_bet=false`, toast success/422, MSW реально меняет store, после invalidate обновляются list + detail + bets.
- **История ставок:** hide-empty, пометка «(я)» через `CURRENT_ORGANIZATION_ID`, toggle `all` (активные vs отменённые, CRG-1002).
- **Цены:** пара с НДС / без НДС на карточке, деталке и в таблице ставок.

## Какие риски остались

- OpenAPI местами неоднозначен (`status` vs `statuses`, 200 setBet без body).
- Нет E2E; MSW только в DEV.
- Multi-select `statuses` в URL есть, отдельный control — упрощённо.

## Что бы кандидат улучшил при наличии ещё одного дня

- E2E-smoke (список → деталка → ставка).
- **Список:** держать фильтрацию и пагинацию строго на бэке (`POST /auctions/list` + `meta`); в UI — multi-select `statuses`, явный total/`last_page` из meta, сброс фильтров одной кнопкой.
- **Ставки:** sort/filter/pagination/virtualization — тоже с бэка (в текущем OpenAPI у bets только `all`; нужны query-параметры в контракте).
- **UI/UX фильтров:** на desktop свернуть «шумную» панель (collapse / «Ещё фильтры»), на mobile — drawer; не показывать все контролы сразу в два ряда.
- **Карточки списка:** плотнее иерархия (меньше конкурирующих chips), на узких экранах CTA в одну колонку без наложений.
- **Продакшен-полировка:** убрать отладочные подписи вроде «Данные через MSW…» и сырые флаги (`can_set_bet: да`) с деталки — оставить поведение, не debug-текст.
- Подтверждение перед отправкой ставки + более явный empty/error copy без жаргона OpenAPI.
