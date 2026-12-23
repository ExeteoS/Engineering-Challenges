# Архитектура / Architecture

**MB-001 · Revision 0.8 · 2026-12-23**
**RU** — каноническая версия / **EN** — synchronized translation.
[Русская версия](#русская-версия) · [English version](#english-version) · [Project README](../README.md)

## Русская версия

**Текущая архитектурная граница (Revision 0.7):**
Next.js, React, TypeScript, локальный серверный API,
сервис анализа и GroqProvider. F4 подключён к GPT-OSS 120B; MockAnalyzer сохранён для тестов.
PostgreSQL, Supabase Auth, архив, retention, экспорт
и BYOK — перспективная архитектура, не текущие зависимости.
Vercel Hobby: публичный деплой проверен.
Ниже сохранены исходные архитектурные решения для расширения.

### Технологический стек MVP и Post-MVP

MVP: Next.js (React, TypeScript, Node.js), GitHub; Groq на F4. Post-MVP: PostgreSQL, Supabase Auth и BYOK. Vitest и Playwright — кандидаты для тестирования. Vercel — выбранное направление публичного хостинга; бесплатно и без дополнительной инфраструктуры только если проверка тарифов и фактического развёртывания подтвердит это. Версии зависимостей F1 закреплены в `package.json` и `package-lock.json`. Ollama не часть обязательной поставки.

Модульный монолит: одно веб-приложение с серверными API и независимыми по ответственности модулями. Черновик Sites/Vinext — референс, не финальный стек и не публикуемый код.

### Исторический поток F3

HTTP POST → `src/app/api/analyze/route.ts` (JSON и ввод) → `analysisService.ts` → `MockAnalyzer` → `resultValidator.ts` → JSON-ответ. Типы: `src/types/api.ts`, `src/types/meeting.ts`. `prompt.ts` подготовлен, но не вызывается. На F3 UI использовал собственный Mock; HTTP-клиент реализован в F5. Общий серверный интерфейс и Groq реализованы в F4. Нет внешних запросов, ключей или новых зависимостей.

### Реализованный поток F4

POST /api/analyze → AnalysisService → GroqProvider.generate(systemPrompt, transcript) → Groq API → JSON.parse → ResultValidator → MeetingResult. Native fetch, 30 с, 4096 токенов генерации, reasoning low, JSON object, finish_reason stop; без повторов и fallback. GROQ_API_KEY и GROQ_MODEL задаются на сервере. На F4 UI оставался Mock; F5 подключил реальный API.

### Реализованный поток F5

`page.tsx` → `LiveMeetingWorkspace` (client boundary) → `MeetingWorkspace` → `useMeetingAnalysis` → `analysisClient.ts` → POST /api/analyze. HTTP-адаптер использует fetch и общий контракт типов; при ошибке hook сохраняет текст и позволяет повторить запрос. Синхронный ref защищает от повторного запуска в одном экземпляре UI, но не ограничивает публичный API. Mock и ResultToolbar сохранены вне основной страницы. Название модели в шапке статическое; синхронизировать при изменении GROQ_MODEL.

### Защита F6.2

API читает поток до 128 КиБ перед JSON.parse; превышение возвращает 413. ProviderRateLimitError преобразуется в HTTP 429; клиент распознаёт 429 до разбора JSON, включая ответ WAF. Hook сохраняет ввод и показывает специальное сообщение. WAF: POST /api/analyze, 10 запросов за 60 секунд на IP, fixed window, HTTP 429; новый порог проверен владельцем 2026-12-23 (ранее 3). Глобального распределённого лимитера нет.

### Целевые потоки (F4–F5 и Post-MVP)

```mermaid
flowchart TD
  U[Пользователь] --> F[React frontend]
  F -->|POST /api/analyze| A[Next.js server API]
  A --> V[Input validation]
  V --> L[Analysis / LLM adapter]
  L --> O[Groq / future BYOK provider]
  O --> L
  L --> C[Schema + evidence validation]
  C --> F
  F --> E[Human review / export]
  F -->|Explicit save; authenticated| S[Archive module]
  S --> D[(PostgreSQL)]
  H[Supabase Auth] --> S
  J[Scheduled retention job] --> D
  J --> N[Account + email notification]
```

### Ответственность модулей

| Модуль | Вход → выход | Граница |
| --- | --- | --- |
| UI | текст/настройки → состояние запроса/результат | не содержит секрет сервиса; не доверяет только клиентской валидации |
| API | HTTP JSON → результат/безопасная ошибка | проверяет ввод, полномочия, размер; не принимает команды из расшифровки |
| Analysis | расшифровка + модель → контракт результата | промпт, вызов адаптера, валидация схемы и цитат; не управляет пользователями |
| LLM | нормализованный запрос → нормализованный ответ | фиксированные разрешённые провайдеры/эндпоинты; никаких произвольных URL |
| Auth | email и сессия → подтверждённая идентичность | использовать Supabase Auth; способ входа согласовать; не реализовывать собственное хранение паролей |
| Archive | результат + сессия → запись пользователя | читать/экспортировать/продлевать/удалять только собственные неистёкшие записи |
| Retention | текущее время + запись → уведомление/удаление | независимо от открытия страницы; повторные запуски должны быть безопасны |
| Export | финальный протокол → PDF/DOCX/MD | не вызывает LLM; одинаковые поля и смысл, разные форматы |

### Кандидат структуры файлов

```text
src/app/             # страницы, route handlers
src/components/      # UI и системные состояния
src/modules/
  analysis/          # сборка запроса и проверка ответа
  llm/               # интерфейс адаптера и провайдеры
  auth/              # сессия и идентичность
  archive/           # сохранение, чтение, срок, удаление
  export/            # форматирование документов
src/types/           # контракты данных
src/lib/             # общие функции
tests/               # unit / integration / e2e
docs/                # спецификации и evidence
```

POST /api/analyze реализован в F3 (см. DATA-CONTRACT). Перспективные HTTP-контракты: POST /api/archive; GET /api/archive; GET/DELETE /api/archive/:id; POST /api/archive/:id/extend; экспорт из текущего/архивного результата. Отдельная задача подтвердит пути, схемы и коды ошибок.

### Безопасность и эксплуатация — требования до публичного запуска

- Проверять сессию и владение записью на сервере и политиками PostgreSQL RLS; клиентские идентификаторы не авторизуют доступ.
- Сервисный Groq-ключ только в секретах backend; BYOK-ключ в памяти сеанса, через HTTPS к фиксированному провайдеру, не сохранять и не журналировать. Не публиковать реальные ключи или персональные расшифровки.
- Уведомить пользователя об отправке текста внешней модели и соответствующей политике провайдера; гостевые данные не сохраняются приложением в архиве. Проверить логи, резервные копии и ограничения провайдера отдельно.
- Ограничить длину запроса, частоту и объём вывода; не включать автоматический переход на платную/другую модель. Если бесплатная недоступна, сообщить об ошибке и сохранить ввод.
- В схеме и промпте расшифровка — данные, не инструкции. Проверка цитаты не гарантирует семантической истинности; пользователь проверяет выводы.
- Сроки и квоты хостинга, почты, базы, запуска заданий и публичной регистрации — ещё не проверены. Выбор бесплатного набора требует отдельной проверки.

### Ссылки для проверки реализации

[Next.js route handlers](https://nextjs.org/docs/app/getting-started/route-handlers), [Vercel Next.js](https://vercel.com/docs/frameworks/full-stack/nextjs), [Supabase Auth](https://supabase.com/docs/guides/auth), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Groq](https://console.groq.com/docs/overview). Источники — документация, не доказательства интеграции.

---

## English version

F6.2 protection: stream HTTP body up to 128 KiB before JSON parsing; overflow returns 413. ProviderRateLimitError maps to HTTP 429; client checks 429 before JSON parsing, including WAF responses. Hook retains input and displays a dedicated notice. WAF: POST /api/analyze, 10 requests per 60 seconds per IP, fixed window, HTTP 429; updated threshold verified by the owner on 2026-12-23 (previously 3). No global distributed limiter.

**Current architecture boundary (Revision 0.7):**
Next.js, React, TypeScript, local server API,
analysis service and GroqProvider. F4 integrates GPT-OSS 120B; MockAnalyzer remains for tests.
PostgreSQL, Supabase Auth, archive, retention, export
and BYOK are future architecture, not current dependencies.
Vercel Hobby public deployment verified.
Original architecture decisions are retained below.

### MVP and Post-MVP technology stack

MVP: Next.js (React, TypeScript, Node.js), GitHub; Groq at F4. Post-MVP: PostgreSQL, Supabase Auth and BYOK. Vitest and Playwright are testing candidates. Vercel is the chosen public-hosting direction; free hosting without extra infrastructure depends on verifying quotas and actual deployment. F1 dependency versions are pinned in `package.json` and `package-lock.json`. Ollama is not part of mandatory delivery.

A modular monolith: one web application with server APIs and separation by responsibility. The private Sites/Vinext draft is a reference, not the final stack or published source.

### Historical F3 flow

HTTP POST → `src/app/api/analyze/route.ts` (JSON and input) → `analysisService.ts` → `MockAnalyzer` → `resultValidator.ts` → JSON response. Types: `src/types/api.ts`, `src/types/meeting.ts`. `prompt.ts` is prepared but not invoked. At F3 the UI used its own mock; the HTTP client was implemented in F5. Shared server provider interface and Groq are implemented in F4. No external calls, keys or new dependencies.

### Implemented F4 flow

POST /api/analyze → AnalysisService → GroqProvider.generate(systemPrompt, transcript) → Groq API → JSON.parse → ResultValidator → MeetingResult. Native fetch, 30 s, 4096 completion tokens, low reasoning, JSON object, finish_reason stop; no retries or fallback. GROQ_API_KEY and GROQ_MODEL are server configuration. At F4 the UI remained mock; F5 connected the live API.

### Implemented F5 flow

`page.tsx` → `LiveMeetingWorkspace` (client boundary) → `MeetingWorkspace` → `useMeetingAnalysis` → `analysisClient.ts` → POST /api/analyze. The HTTP adapter uses fetch and shared types; on failure the hook retains input and allows retry. A synchronous ref prevents duplicate starts within one UI instance, not public API abuse. Mock and ResultToolbar remain outside the main page. The model label is static; synchronize it when GROQ_MODEL changes.

### Target flows (F4–F5 and Post-MVP)

```mermaid
flowchart TD
  U[User] --> F[React frontend]
  F -->|POST /api/analyze| A[Next.js server API]
  A --> V[Input validation]
  V --> L[Analysis / LLM adapter]
  L --> O[Groq / future BYOK provider]
  O --> L
  L --> C[Schema + evidence validation]
  C --> F
  F --> E[Human review / export]
  F -->|Explicit save; authenticated| S[Archive module]
  S --> D[(PostgreSQL)]
  H[Supabase Auth] --> S
  J[Scheduled retention job] --> D
  J --> N[Account + email notification]
```

### Module responsibilities

| Module | Input → output | Boundary |
| --- | --- | --- |
| UI | text/settings → request/result state | no service secret; client-only validation is insufficient |
| API | HTTP JSON → result/safe error | validate input, authority and size; never execute transcript instructions |
| Analysis | transcript + model → result contract | prompt, adapter call, schema and excerpt validation; no user management |
| LLM | normalized request → normalized response | fixed approved providers/endpoints; no arbitrary URLs |
| Auth | email/session → verified identity | Supabase Auth; confirm login method; no custom password persistence |
| Archive | result + session → user record | read/export/extend/delete only own, unexpired records |
| Retention | time + record → notification/deletion | independent of page visits; retries must be safe |
| Export | final brief → PDF/DOCX/MD | no LLM call; same meaning and fields across formats |

### Proposed file layout

```text
src/app/             # pages and route handlers
src/components/      # UI and system states
src/modules/
  analysis/          # request assembly and output validation
  llm/               # adapter interface and providers
  auth/              # session and identity
  archive/           # save, read, expiry, delete
  export/            # document formatting
src/types/           # data contracts
src/lib/             # shared functions
tests/               # unit / integration / e2e
docs/                # specifications and evidence
```

POST /api/analyze is implemented in F3 (see DATA-CONTRACT). Future HTTP contracts: POST /api/archive; GET /api/archive; GET/DELETE /api/archive/:id; POST /api/archive/:id/extend; export current/archived result. Confirm paths, schemas and errors in a dedicated task.

### Security and operations — public launch requirements

- Verify session and ownership on the server and through PostgreSQL RLS; client identifiers do not authorize access.
- Keep service Groq key in backend secrets only; BYOK in session memory, sent via HTTPS to a fixed provider; do not persist or log. Never publish real keys or personal transcripts.
- Inform users about external-model processing and provider policy; the application does not archive guest data. Assess host logs, backups and provider behavior separately.
- Limit request size, frequency and output; no automatic paid/different-model fallback. If free endpoint fails, show an error and retain input.
- Prompt/schema treat transcript as data. Literal evidence checking does not prove semantic accuracy; human review is required.
- Hosting, email, database, scheduler and registration quotas remain unverified. Confirm the free infrastructure combination separately.

### Implementation reference links

[Next.js route handlers](https://nextjs.org/docs/app/getting-started/route-handlers), [Vercel Next.js](https://vercel.com/docs/frameworks/full-stack/nextjs), [Supabase Auth](https://supabase.com/docs/guides/auth), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Groq](https://console.groq.com/docs/overview). These are documentation references, not integration evidence.


## F6 — Фактическое состояние / Actual status (2026-12-22)

Публичный MVP: https://meeting-brief-ten.vercel.app. Деплой c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. 22.12.2026: HTTP 200, три 400 и два 429; два live-сценария и восстановление после 429 пройдены. Облачное раскрытие цитат не проверено; мобильная приёмка отложена. Видео F7 ожидается.

Public MVP: https://meeting-brief-ten.vercel.app. Deployment c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. On 2026-12-22: HTTP 200, three 400 and two 429 responses; two live scenarios and recovery after 429 passed. Cloud excerpt expansion not verified; mobile acceptance deferred. F7 video pending.

[Deployment and quotas](F6-DEPLOYMENT.md) · [User guide](USER-GUIDE.md)
