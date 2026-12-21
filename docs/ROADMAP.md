# Дорожная карта / Roadmap

**MB-001 · Revision 0.1 · 2026-12-21**  
**RU** — каноническая версия / **EN** — synchronized translation.  
[Русская версия](#русская-версия) · [English version](#english-version) · [Project README](../README.md)

## Русская версия

### Статус этапов

| Этап | Результат / критерий завершения | Обучение | Статус |
| --- | --- | --- | --- |
| F0 | Согласованные требования, архитектура, дизайн-направление, документация | декомпозиция, критерии | SPECIFICATION |
| F1 | Воспроизводимый bootstrap Next.js/TS, инструкция запуска, env template, Git baseline | Node.js, npm, TS, структура файлов | PLANNED |
| F2 | Три колонки + план; пустой ввод, загрузка, ошибка, повтор на тестовых данных | React, события, CSS, state | PLANNED |
| F3 | Серверный маршрут, единый JSON, адаптеры и валидация; тесты без ключа | HTTP, async, JSON, контракт | PLANNED |
| F4 | Реальный вызов подтверждённой фронтирной DeepSeek через OpenRouter, бесплатный гостевой режим, BYOK | LLM adapter, промпты, границы | PLANNED |
| F5 | Корректировки, добавление/удаление задач, provenance, PDF/DOCX/MD | типы, редактирование, сериализация | PLANNED |
| F6 | Email auth, PostgreSQL, ручной архив, RLS, повторный экспорт | sessions, SQL, ownership | PLANNED |
| F7 | 30-дневная политика, предупреждение и удаление; проверка времени и гонок | scheduled jobs, timestamps | PLANNED |
| F8 | Интеграционные и E2E-проверки; независимая приёмка, доступное работодателю развёртывание | тестирование, деплой | PLANNED |
| F9 | README с фактическим запуском, доказательства, скриншоты, видео с камерой, ссылка на продукт | объяснение решений клиенту | PLANNED |

Сначала обязательный цикл тестового задания (F1–F4), затем дополнения. Если бюджет/инфраструктура не позволяет, не объявлять неподтверждённое завершённым; согласовать границы. Не публиковать частные рабочие данные. Время реализации и используемые AI-инструменты записываются по факту.

### Открытые решения для ближайшей работы

| ID | Вопрос | Этап |
| --- | --- | --- |
| O-01 | Pin Next.js/Node/deps, точный scaffold; перенос только подходящих частей частного черновика | F1 |
| O-02 | Подтвердить компоненты UI, конечную палитру, адаптивность | F2 |
| O-03 | Машинная схема, происхождение правок, длина ввода, таймауты и ошибки | F3 |
| O-04 | Реальная доступность бесплатной DeepSeek модели OpenRouter и условия, публичная квота и защита от исчерпания; BYOK-провайдеры/выбор модели | F4 |
| O-05 | Библиотеки экспорта, поведение длинных/многоязычных документов | F5 |
| O-06 | Email OTP/ссылка/пароль, SMTP, проверка Supabase/Vercel бесплатных ограничений, политики RLS и схема | F6 |
| O-07 | Планировщик, идемпотентность уведомлений, удаление/резервные копии, поведение гонок | F7 |
| O-08 | Открытая лицензия, публичная ссылка и доказательства, видео/камера | F8–F9 |

### Порядок совместной работы

Одна атомарная задача → чтение правил → проверка baseline → реализация → локальная проверка → объяснение файлов и запроса владельцу → review → отдельно разрешённый commit и push. В GitHub хранится согласованное состояние; незакоммиченные локальные файлы не синхронизируются автоматически. Не смешивать Loom of Echo, другие кейсы и Meeting Brief. Облачный черновик не переносить целиком: сравнить с новой спецификацией.

После каждого этапа владелец должен уметь объяснить клиентский сценарий, поток данных, причины решений, ключевые ограничения и доказательства.

---

## English version

### Stage status

| Stage | Deliverable / exit criterion | Learning | Status |
| --- | --- | --- | --- |
| F0 | Agreed requirements, architecture, design direction and documentation | decomposition, acceptance | SPECIFICATION |
| F1 | Reproducible Next.js/TS bootstrap, setup, env template, Git baseline | Node.js, npm, TS, file structure | PLANNED |
| F2 | Three columns + action plan; empty, loading, error, retry with test data | React, events, CSS, state | PLANNED |
| F3 | Server route, shared JSON, adapters and validation; tests without key | HTTP, async, JSON, contracts | PLANNED |
| F4 | Real call to confirmed frontier DeepSeek via OpenRouter, free guest mode, BYOK | LLM adapters, prompting, boundaries | PLANNED |
| F5 | Edits, add/delete tasks, provenance, PDF/DOCX/MD | types, editing, serialization | PLANNED |
| F6 | Email auth, PostgreSQL, manual archive, RLS, re-export | sessions, SQL, ownership | PLANNED |
| F7 | 30-day policy, notification and deletion; time and race tests | scheduled jobs, timestamps | PLANNED |
| F8 | Integration and E2E verification, independent acceptance, employer-accessible deployment | testing, deployment | PLANNED |
| F9 | Actual setup README, evidence, screenshots, webcam-on video, product link | explain decisions to clients | PLANNED |

First complete the assignment core (F1–F4), then extensions. If budget/infrastructure prevents delivery, do not claim unverified capability; agree on boundaries. Do not publish private working data. Record development time and AI tools as actually used.

### Open implementation decisions

| ID | Question | Stage |
| --- | --- | --- |
| O-01 | Pin Next.js/Node/deps and scaffold; transfer only appropriate parts of private draft | F1 |
| O-02 | Confirm UI components, final palette and responsiveness | F2 |
| O-03 | Machine schema, edit provenance, size limits, timeout and errors | F3 |
| O-04 | Verify free DeepSeek route via OpenRouter, terms, public quota and abuse protection; BYOK providers/model selection | F4 |
| O-05 | Export libraries, long/multilingual document behavior | F5 |
| O-06 | Email OTP/link/password, SMTP, Supabase/Vercel free limits, RLS policies and schema | F6 |
| O-07 | Scheduler, notification idempotency, deletion/backups and race behavior | F7 |
| O-08 | Open-source license, public link and evidence, video/camera | F8–F9 |

### Collaborative workflow

One atomic task → read rules → verify baseline → implement → local verification → explain files and request flow to owner → review → separately authorized commit and push. GitHub is the agreed state; unpublished local files are not automatically synchronized. Keep Loom of Echo, other cases and Meeting Brief separate. Do not import the cloud draft wholesale; compare it to the new specification.

After each stage, the owner should be able to explain the client scenario, data flow, rationale, constraints and evidence.
