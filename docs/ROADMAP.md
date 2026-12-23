# Дорожная карта / Roadmap

**MB-001 · Revision 0.7 · 2026-12-22**
**RU** — каноническая версия / **EN** — synchronized translation.
[Русская версия](#русская-версия) · [English version](#english-version) · [Project README](../README.md)

## Русская версия

### Статус этапов

| Этап | Результат / критерий завершения | Обучение | Статус |
| --- | --- | --- | --- |
| F0 | Спецификация и архитектура | декомпозиция | COMPLETE |
| F1 | Проверенный bootstrap | Node.js, TypeScript | PUBLISHED |
| F2 | UI Foundation: F2.1–F2.8 опубликованы; F2.9 опубликован | React, CSS, state | PUBLISHED |
| F3 | Локальный API, валидация, сервис анализа, MockAnalyzer, подготовленный промпт, проверка результата и ошибки | HTTP, JSON, contracts | PUBLISHED |
| F4 | Groq, GPT-OSS 120B, серверный ключ, адаптер, два live-сценария | LLM integration | PUBLISHED |
| F5 | UI/API интеграция, удаление Mock-панели и неработающих элементов, сквозная приёмка | Integration | PUBLISHED |
| F6 | Проверка условий Vercel, публичный деплой, защита ключа и API-лимитов | Deployment | VERIFIED |
| F7 | Финальный README, доказательства, публичная ссылка и видео с камерой | Delivery | PLANNED |

Сначала обязательный цикл тестового задания (F1–F7), затем дополнения. Если бюджет/инфраструктура не позволяет, не объявлять неподтверждённое завершённым; согласовать границы. Не публиковать частные рабочие данные. Время реализации и используемые AI-инструменты записываются по факту.

### Открытые решения для ближайшей работы

| ID | Вопрос | Этап |
| --- | --- | --- |
| O-01 | RESOLVED: версии закреплены, создан новый каркас без переноса черновика | F1 |
| O-02 | Мобильная адаптация и приёмка отложены владельцем | Post-MVP |
| O-03 | RESOLVED: HTTP-схема, локальные лимиты и ошибки; интерфейс и таймаут реализованы F4; лимит сырого тела и 429 проверены на F6.2; сетевые тесты провайдера остаются открыты | F3 / F4–F6 |
| O-04 | Groq выбран и проверен локально; бесплатная квота аккаунта подтверждена; WAF и публичная приёмка проверены | F6 |
| O-05 | Библиотеки экспорта, поведение длинных/многоязычных документов | Post-MVP |
| O-06 | Email OTP/ссылка/пароль, SMTP, проверка бесплатных ограничений Supabase, политики RLS и схема | Post-MVP |
| O-07 | Планировщик, идемпотентность уведомлений, удаление/резервные копии, поведение гонок | Post-MVP |
| O-08 | [Лицензия для оценки](../LICENSE.md) определена, демо и результаты проверок опубликованы. Осталось видео с камерой. | F6–F7 |

### Доказательства F2

| Stage | Commit | Deliverable |
| --- | --- | --- |
| F2.1 | `84cb7ea` | Visual Foundation |
| F2.2 | `cbe78bb` | Application Layout |
| F2.3 | `dc5c164` | Transcript Validation |
| F2.4 | `ec89f7f` | Summary and Decisions |
| F2.5 | `b44d13f` | Action Plan |
| F2.6 | `de1ffad` | Application State |
| F2.7 | `ed6b8c6` | Deterministic Mock Integration |
| F2.8 | `79df314` | Typography and List Markers |

Подтверждены сборка, TypeScript, проверка исходников,
ручные desktop- и Mock-проверки.

Не подтверждены автоматизированная проверка конкурентных
запросов, полная мобильная приёмка, визуальная проверка
исправленных маркеров заполненной панели и реальная LLM.

### Доказательства F5

`12d8a12`: typecheck и production build PASS; два live-сценария в браузере, пустой ввод, раскрытие цитат, offline/retry и сохранение текста проверены локально. Desktop принят. Сроки и порядок извлекаются нестабильно (MB-10 PARTIAL); инструментальный тест параллельных запросов не выполнен. Мобильная приёмка Post-MVP. Следующий этап F6: проверить условия хостинга и Groq, защитить квоту и HTTP-тело, проверить секреты и публичный запуск.

### Доказательства F4

`6b681ba`: production build и typecheck PASS; два live-сценария, 6/6 дословных цитат; пустой ввод/невалидный JSON 400, превышение 413, отсутствие ключа PASS по подтверждению владельца. UI ещё Mock. Следующий этап F5. Ограничения — TEST-PLAN.

### Доказательства F3

Коммит реализации `d205c1b`: TypeScript и production build PASS, валидатор 15/15, production API 8/8. Локальный Mock обслуживает только известные фикстуры. Промпт не подключён, реальная модель и сеть не проверены. Подробности и ограничения — TEST-PLAN.md. F2.9 опубликован в `77061e9`.

### Post-MVP

Предыдущая дорожная карта F5–F9 пересмотрена.
Старые статусы не доказывают выполнение новых этапов.

- MB-11–MB-15: редактирование, экспорт, авторизация,
  архив, хранение и уведомления.
- MB-16: происхождение пользовательских правок.
- MB-17: PDF, DOCX, Markdown.
- MB-18: BYOK, выбор моделей, дополнительные провайдеры.
- Мультиязычный UI и независимый язык анализа.
- Расширенные тесты, доступность и мониторинг.

Деплой завершён; видеопрезентация остаётся обязательной.

### Порядок совместной работы

Одна атомарная задача → чтение правил → проверка baseline → реализация → локальная проверка → объяснение файлов и запроса владельцу → review → отдельно разрешённый commit и push. В GitHub хранится согласованное состояние; незакоммиченные локальные файлы не синхронизируются автоматически. Не смешивать Loom of Echo, другие кейсы и Meeting Brief. Облачный черновик не переносить целиком: сравнить с новой спецификацией.

После каждого этапа владелец должен уметь объяснить клиентский сценарий, поток данных, причины решений, ключевые ограничения и доказательства.

---

## English version

### Stage status

| Stage | Deliverable / exit criterion | Learning | Status |
| --- | --- | --- | --- |
| F0 | Specification and architecture | decomposition | COMPLETE |
| F1 | Verified bootstrap | Node.js, TypeScript | PUBLISHED |
| F2 | UI Foundation: F2.1–F2.8 published; F2.9 published | React, CSS, state | PUBLISHED |
| F3 | Local API, validation, analysis service, MockAnalyzer, prepared prompt, result validation and errors | HTTP, JSON, contracts | PUBLISHED |
| F4 | Groq, GPT-OSS 120B, server key, adapter, two live scenarios | LLM integration | PUBLISHED |
| F5 | UI/API integration, remove mock panel and unavailable controls, end-to-end acceptance | Integration | PUBLISHED |
| F6 | Verify Vercel terms, public deployment, key security and API quota protection | Deployment | VERIFIED |
| F7 | Final README, evidence, public link and camera-on video | Delivery | PLANNED |

First complete the assignment core (F1–F7), then extensions. If budget/infrastructure prevents delivery, do not claim unverified capability; agree on boundaries. Do not publish private working data. Record development time and AI tools as actually used.

### Open implementation decisions

| ID | Question | Stage |
| --- | --- | --- |
| O-01 | RESOLVED: versions pinned; fresh scaffold created without importing the draft | F1 |
| O-02 | Mobile adaptation and acceptance deferred by owner | Post-MVP |
| O-03 | RESOLVED: HTTP schema, local limits and errors; provider interface and timeout implemented in F4; raw body limits and 429 verified at F6.2; provider network tests remain open | F3 / F4–F6 |
| O-04 | Groq selected and locally verified; account free quota confirmed; WAF and public acceptance verified | F6 |
| O-05 | Export libraries, long/multilingual document behavior | Post-MVP |
| O-06 | Email OTP/link/password, SMTP, Supabase free limits, RLS policies and schema | Post-MVP |
| O-07 | Scheduler, notification idempotency, deletion/backups and race behavior | Post-MVP |
| O-08 | [Evaluation license](../LICENSE.md) defined, demo and verification results published. Video with camera pending. | F6–F7 |

### F2 evidence

| Stage | Commit | Deliverable |
| --- | --- | --- |
| F2.1 | `84cb7ea` | Visual Foundation |
| F2.2 | `cbe78bb` | Application Layout |
| F2.3 | `dc5c164` | Transcript Validation |
| F2.4 | `ec89f7f` | Summary and Decisions |
| F2.5 | `b44d13f` | Action Plan |
| F2.6 | `de1ffad` | Application State |
| F2.7 | `ed6b8c6` | Deterministic Mock Integration |
| F2.8 | `79df314` | Typography and List Markers |

Build, TypeScript, source review, manual desktop
and mock checks are confirmed.

Automated concurrent-request verification, full mobile
acceptance, populated list-marker visual verification
and live LLM integration remain unverified.

### F5 evidence

`12d8a12`: typecheck and production build PASS; two live browser scenarios, empty input, expandable excerpts, offline/retry and input retention locally verified. Desktop accepted. Deadline and dependency extraction varies (MB-10 PARTIAL); no instrumented duplicate-request test. Mobile acceptance is Post-MVP. Next F6: verify hosting and Groq terms, protect quota and HTTP body, verify secrets and public launch.

### F4 evidence

`6b681ba`: production build and typecheck PASS; two live scenarios, 6/6 literal excerpts; blank input/invalid JSON 400, oversized 413, missing key PASS per owner confirmation. UI remains mock. Next: F5. Limits in TEST-PLAN.

### F3 evidence

Implementation commit `d205c1b`: TypeScript and production build PASS, validator 15/15, production API 8/8. Local mock serves known fixtures only. Prompt is not wired; live model and network are untested. See TEST-PLAN.md for details and limits. F2.9 was published in `77061e9`.

### Post-MVP

The previous F5–F9 roadmap has been revised.
Old statuses do not prove completion of new stages.

- MB-11–MB-15: editing, export, authentication,
  archive, retention and notifications.
- MB-16: provenance of user edits.
- MB-17: PDF, DOCX, Markdown.
- MB-18: BYOK, model selection, additional providers.
- Multilingual UI and independent analysis language.
- Extended testing, accessibility and monitoring.

Deployment complete; video presentation remains mandatory.

### Collaborative workflow

One atomic task → read rules → verify baseline → implement → local verification → explain files and request flow to owner → review → separately authorized commit and push. GitHub is the agreed state; unpublished local files are not automatically synchronized. Keep Loom of Echo, other cases and Meeting Brief separate. Do not import the cloud draft wholesale; compare it to the new specification.

After each stage, the owner should be able to explain the client scenario, data flow, rationale, constraints and evidence.


## F6 — Фактическое состояние / Actual status (2026-12-22)

Публичный MVP: https://meeting-brief-ten.vercel.app. Деплой c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. 22.12.2026: HTTP 200, три 400 и два 429; два live-сценария и восстановление после 429 пройдены. Облачное раскрытие цитат не проверено; мобильная приёмка отложена. Видео F7 ожидается.

Public MVP: https://meeting-brief-ten.vercel.app. Deployment c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. On 2026-12-22: HTTP 200, three 400 and two 429 responses; two live scenarios and recovery after 429 passed. Cloud excerpt expansion not verified; mobile acceptance deferred. F7 video pending.

[Deployment and quotas](F6-DEPLOYMENT.md) · [User guide](USER-GUIDE.md)
