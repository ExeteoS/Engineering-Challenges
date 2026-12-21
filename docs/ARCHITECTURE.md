# Архитектура / Architecture

**MB-001 · Revision 0.1 · 2026-12-21**  
**RU** — каноническая версия / **EN** — synchronized translation.  
[Русская версия](#русская-версия) · [English version](#english-version) · [Project README](../README.md)

## Русская версия

### Принятый технологический стек

Next.js (React, TypeScript, Node.js), PostgreSQL, Supabase Auth, OpenRouter + BYOK, Vitest + Playwright, GitHub. Vercel — выбранное направление публичного хостинга; бесплатно и без дополнительной инфраструктуры только если проверка тарифов и фактического развёртывания подтвердит это. Версии зависимостей F1 закреплены в `package.json` и `package-lock.json`. Ollama не часть обязательной поставки.

Модульный монолит: одно веб-приложение с серверными API и независимыми по ответственности модулями. Черновик Sites/Vinext — референс, не финальный стек и не публикуемый код.

### Потоки

```mermaid
flowchart TD
  U[Пользователь] --> F[React frontend]
  F -->|POST /api/analyze| A[Next.js server API]
  A --> V[Input validation]
  V --> L[Analysis / LLM adapter]
  L --> O[OpenRouter / BYOK provider]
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

Предлагаемые HTTP-контракты (пути не закреплены окончательно): POST /api/analyze; POST /api/archive; GET /api/archive; GET/DELETE /api/archive/:id; POST /api/archive/:id/extend; экспорт из текущего/архивного результата. Отдельная задача подтвердит пути, схемы и коды ошибок.

### Безопасность и эксплуатация — требования до публичного запуска

- Проверять сессию и владение записью на сервере и политиками PostgreSQL RLS; клиентские идентификаторы не авторизуют доступ.
- Сервисный OpenRouter-ключ только в секретах backend; BYOK-ключ в памяти сеанса, через HTTPS к фиксированному провайдеру, не сохранять и не журналировать. Не публиковать реальные ключи или персональные расшифровки.
- Уведомить пользователя об отправке текста внешней модели и соответствующей политике провайдера; гостевые данные не сохраняются приложением в архиве. Проверить логи, резервные копии и ограничения провайдера отдельно.
- Ограничить длину запроса, частоту и объём вывода; не включать автоматический переход на платную/другую модель. Если бесплатная недоступна, сообщить об ошибке и сохранить ввод.
- В схеме и промпте расшифровка — данные, не инструкции. Проверка цитаты не гарантирует семантической истинности; пользователь проверяет выводы.
- Сроки и квоты хостинга, почты, базы, запуска заданий и публичной регистрации — ещё не проверены. Выбор бесплатного набора требует отдельной проверки. 

### Ссылки для проверки реализации

[Next.js route handlers](https://nextjs.org/docs/app/getting-started/route-handlers), [Vercel Next.js](https://vercel.com/docs/frameworks/full-stack/nextjs), [Supabase Auth](https://supabase.com/docs/guides/auth), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [OpenRouter](https://openrouter.ai/docs). Источники — документация, не доказательства интеграции.

---

## English version

### Agreed stack

Next.js (React, TypeScript, Node.js), PostgreSQL, Supabase Auth, OpenRouter + BYOK, Vitest + Playwright, GitHub. Vercel is the chosen public-hosting direction; free hosting without extra infrastructure depends on verifying quotas and actual deployment. F1 dependency versions are pinned in `package.json` and `package-lock.json`. Ollama is not part of mandatory delivery.

A modular monolith: one web application with server APIs and separation by responsibility. The private Sites/Vinext draft is a reference, not the final stack or published source.

### Flows

```mermaid
flowchart TD
  U[User] --> F[React frontend]
  F -->|POST /api/analyze| A[Next.js server API]
  A --> V[Input validation]
  V --> L[Analysis / LLM adapter]
  L --> O[OpenRouter / BYOK provider]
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

Proposed HTTP contracts (paths not final): POST /api/analyze; POST /api/archive; GET /api/archive; GET/DELETE /api/archive/:id; POST /api/archive/:id/extend; export current/archived result. Confirm paths, schemas and errors in a dedicated task.

### Security and operations — public launch requirements

- Verify session and ownership on the server and through PostgreSQL RLS; client identifiers do not authorize access.
- Keep service OpenRouter key in backend secrets only; BYOK in session memory, sent via HTTPS to a fixed provider; do not persist or log. Never publish real keys or personal transcripts.
- Inform users about external-model processing and provider policy; the application does not archive guest data. Assess host logs, backups and provider behavior separately.
- Limit request size, frequency and output; no automatic paid/different-model fallback. If free endpoint fails, show an error and retain input.
- Prompt/schema treat transcript as data. Literal evidence checking does not prove semantic accuracy; human review is required.
- Hosting, email, database, scheduler and registration quotas remain unverified. Confirm the free infrastructure combination separately.

### Implementation reference links

[Next.js route handlers](https://nextjs.org/docs/app/getting-started/route-handlers), [Vercel Next.js](https://vercel.com/docs/frameworks/full-stack/nextjs), [Supabase Auth](https://supabase.com/docs/guides/auth), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [OpenRouter](https://openrouter.ai/docs). These are documentation references, not integration evidence.
