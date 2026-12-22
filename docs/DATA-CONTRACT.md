# Контракт данных / Data contract

**MB-001 · Revision 0.7 · 2026-12-22**
**RU** — каноническая версия / **EN** — synchronized translation.
[Русская версия](#русская-версия) · [English version](#english-version) · [Project README](../README.md)

## Русская версия

**Границы MVP (Revision 0.7):** непустая расшифровка,
структурированный результат и серверная валидация.
Модель выбирается серверной конфигурацией.
Пользовательский выбор модели, BYOK, название архивной
записи, ручные правки, provenance, экспорт, архив
и сроки хранения относятся к Post-MVP.
Контракт результата и правила исходных цитат сохраняются.
HTTP-контракт, лимиты и формат sequence закреплены в F3.
Ниже сохранены перспективные контракты.

### Принятые принципы

Разделять вход запроса, результат модели, проверенный/исправленный протокол и системную архивную запись. Один итоговый протокол используется интерфейсом, архивом и всеми экспортами. Никаких LLM-генерируемых userId, сроков хранения или прав доступа.

Вход MVP: обязательный непустой текст; модель определяется сервером. Выбор модели пользователем и название встречи относятся к Post-MVP; язык результата по умолчанию соответствует языку встречи. Провайдер Groq фиксирован; GROQ_MODEL задаётся серверным окружением, проверяется наличие значения, отдельного allowlist нет. Ключ BYOK — параметр сеанса/запроса, не часть протокола и не архивное поле. Лимит текста: 20 000 единиц UTF-16.

### HTTP-контракт F3

`POST /api/analyze`: JSON `{ "transcript": "..." }`. Непустая строка обязательна; пробелы проверяются через trim, исходный текст сохраняется. Лишние входные поля игнорируются. Успех 200: `{ "success": true, "result": MeetingResult }`. Ошибка: `{ "success": false, "error": "..." }`; 400 — некорректный JSON/ввод, 413 — превышение длины текста, 500 — ошибка анализа или результата. Максимум сериализованного MeetingResult: 40 000 единиц UTF-16, без HTTP-обёртки. Лимиты не являются лимитами байтов или токенов. F6.2: HTTP-тело ограничено 131 072 байтами до разбора JSON, включая chunked transfer; превышение — 413. HTTP 429 провайдера передаётся клиенту. WAF настроен и проверен на F6. F3 обслуживал две mock-фикстуры; F4 использует реальную модель Groq. Таймаут 30 с, прочие ошибки провайдера/JSON/валидации возвращаются как безопасный HTTP 500.

F5: HTTP-клиент отправляет исходный текст, принимает успешный ответ и передаёт ошибки hook. Типизация JSON на клиенте не является runtime-валидацией; результат проверяется сервером. Контракт не изменён.

### Пример контракта модели (JSON, иллюстрация, не исполняемый тест)

Исходный пример: «Договорились выпустить первую версию в пятницу. Аня подготовит макет, Борис проверит форму.»

```json
{
  "summary": "Команда договорилась выпустить первую версию в пятницу.",
  "decisions": [
    {
      "description": "Выпустить первую версию в пятницу.",
      "evidence": "Договорились выпустить первую версию в пятницу."
    }
  ],
  "openQuestions": [],
  "tasks": [
    {
      "description": "Подготовить макет",
      "assignees": ["Аня"],
      "deadline": null,
      "sequence": null,
      "evidence": "Аня подготовит макет"
    },
    {
      "description": "Проверить форму",
      "assignees": ["Борис"],
      "deadline": null,
      "sequence": null,
      "evidence": "Борис проверит форму"
    }
  ]
}
```

| Поле | Семантика |
| --- | --- |
| summary | строка, краткое содержание |
| decisions | массив принятых договорённостей (description, evidence) |
| openQuestions | массив вопросов, оставшихся нерешёнными (предлагается description, evidence при наличии) |
| tasks | массив конкретных поручений; пустой массив, если задач нет |
| assignees | массив явно названных ответственных, включая нескольких; пустой массив при отсутствии |
| deadline | исходная формулировка срока задачи или null; не переводить относительные сроки в даты |
| sequence | явный порядок выполнения или null; не назначать порядок автоматически. Строка или null; машинный граф зависимостей не входит в MVP |
| evidence | дословная цитата, поддерживающая утверждение; для задачи и договорённости модели обязательна |

Не присваивать общий срок выпуска задачам. Не включать предложение, отменённую задачу или гипотезу как решение. Пустые массивы отличаются от неизвестного значения; UI показывает отсутствие задач явно, а отсутствующие атрибуты не выдаёт за определённые.

### Проверка и происхождение

Сервер проверяет форму и типы, отсутствие лишних полей, размер и наличие цитат в исходном тексте. Совпадение строки — необходимое, но не достаточное условие: семантика (связь срока и исполнителя с нужной задачей) проверяется промптом, тестами и человеком. Ошибочный/неполный ответ не представляется валидным протоколом; некорректный результат отклоняется целиком (HTTP 500), без автоматического исправления или повтора.

После генерации человек может менять протокол, добавлять и удалять задачи. Система проставляет признак редактирования на изменённом элементе, а не просит LLM подтверждать правку. Исходная цитата может быть показана как историческое основание исходного вывода, но не как доказательство новой формулировки; для добавленного вручную элемента цитата может отсутствовать. При сохранении и экспорте отражать итог пользователя и происхождение. Точный машинный формат per-item provenance и схема валидации ручных записей — следующий технический контракт.

### Архивная запись (метаданные приложения)

| Поле | Назначение |
| --- | --- |
| id | серверный уникальный ID записи |
| userId | владелец, из подтверждённой сессии |
| title | заданное пользователем название (значение по умолчанию уточнить) |
| createdAt | дата обработки |
| savedAt | момент явного сохранения |
| expiresAt | срок хранения |
| model | фактически использованные provider/model, не ключ |
| editedByUser | наличие ручных изменений, дополнительно к меткам отдельных элементов |
| schemaVersion | версия формата |
| result | единый итоговый протокол, включая фрагменты и метки |

Не хранить полную расшифровку, BYOK или 3 отдельные копии PDF/DOCX/MD. Запись создаётся только зарегистрированным пользователем по явному действию. Сохранять текущий итог, а не автоматически исходный ответ. Гостю возвращается временный результат, доступен экспорт. Сохранение уже архивированных правок не согласовано.

### Сроки

Принято: 30 дней от сохранения; уведомление за 3 дня в аккаунте и email; дополнительный срок 30 дней от текущего expiresAt; по истечении без продления удаление. Доступ до истечения, ручное удаление и повторный экспорт до истечения.

Предлагаемый технический контракт (уточнить перед реализацией): timestamps в UTC; запрет доступа к истёкшей записи даже при задержке фонового задания; атомарное продление только действующей записи; повторяемое задание, не отправляющее систематически дубликаты уведомлений; проверка и гарантированное удаление истёкших записей с учётом резервных копий и политики хостинга. Статус планировщика и email пока не подтверждены.

---

## English version

**MVP scope (Revision 0.7):** non-empty transcript,
structured result and server-side validation.
The model is selected by server configuration.
User model selection, BYOK, archive title, manual edits,
provenance, export, archive and retention are Post-MVP.
The result contract and original excerpt rules are retained.
HTTP contract, limits and sequence format are established in F3.
Future contracts are retained below.

### Agreed principles

Separate request input, model output, reviewed/edited brief and system archive record. The same final brief is used by UI, archive and every export. No model-generated userId, retention metadata or access rights.

MVP input: a non-empty transcript is required; the model is selected by the server. User model selection and meeting title are Post-MVP; output language defaults to the meeting language. Groq is fixed; GROQ_MODEL is server-configured and checked for presence, without a separate allowlist. BYOK credentials belong to the session/request, not the brief or archive. Transcript limit: 20,000 UTF-16 code units.

### F3 HTTP contract

`POST /api/analyze`: JSON `{ "transcript": "..." }`. A nonblank string is required; trim is used for validation, original text is retained. Extra input fields are ignored. Success 200: `{ "success": true, "result": MeetingResult }`. Failure: `{ "success": false, "error": "..." }`; 400 for invalid JSON/input, 413 for transcript length overflow, 500 for analysis or result failure. Serialized MeetingResult limit: 40,000 UTF-16 code units, excluding the HTTP envelope. These are not byte or token limits. F6.2: raw HTTP body capped at 131,072 bytes before JSON parsing, including chunked transfer; overflow returns 413. Provider HTTP 429 is propagated to the client. WAF configured and verified at F6. F3 served two mock fixtures; F4 uses the live Groq model. Timeout is 30 s; other provider/JSON/validation failures return a safe HTTP 500.

F5: the HTTP client sends original text, accepts successful responses and propagates errors to the hook. Client JSON typing is not runtime validation; results are validated on the server. The contract is unchanged.

### Model contract example (JSON, illustrative, not an executed test)

Example transcript: “We agreed to release the first version on Friday. Anya will prepare the mockup, Boris will check the form.”

```json
{
  "summary": "The team agreed to release the first version on Friday.",
  "decisions": [
    {
      "description": "Release the first version on Friday.",
      "evidence": "We agreed to release the first version on Friday."
    }
  ],
  "openQuestions": [],
  "tasks": [
    {
      "description": "Prepare the mockup",
      "assignees": ["Anya"],
      "deadline": null,
      "sequence": null,
      "evidence": "Anya will prepare the mockup"
    },
    {
      "description": "Check the form",
      "assignees": ["Boris"],
      "deadline": null,
      "sequence": null,
      "evidence": "Boris will check the form"
    }
  ]
}
```

| Field | Semantics |
| --- | --- |
| summary | string, concise content |
| decisions | array of accepted agreements (description, evidence) |
| openQuestions | unresolved questions (proposed description and available evidence) |
| tasks | array of concrete tasks; empty array if none |
| assignees | array of explicitly named people, including multiple; empty when none |
| deadline | original task-deadline wording or null; no conversion of relative dates |
| sequence | explicit execution order or null; no invented order. String or null; a machine-readable dependency graph is outside MVP |
| evidence | verbatim excerpt supporting a claim; required for model-produced tasks and agreements |

Do not assign a global release date to tasks. Do not treat proposals, canceled tasks or hypotheses as decisions. Empty arrays differ from unknown values. UI explicitly states when no tasks exist and does not present missing attributes as known.

### Validation and provenance

Server validates shape, types, extra fields, size and literal excerpt presence. String matching is necessary but insufficient: semantics (attachment of deadline and assignee to the correct task) are addressed by prompt, tests and human review. Invalid or incomplete output is not presented as valid; invalid results are rejected in full (HTTP 500), without automatic repair or retry.

Users can edit the brief and add/remove tasks. Mark edited items without calling the LLM again. Original excerpt can remain as historical evidence of the original claim, not proof of changed wording; manually added items can have no excerpt. Save and export the final user-owned result with provenance. The exact per-item provenance schema and validation of manual entries are the next technical contract.

### Archive record (application metadata)

| Field | Purpose |
| --- | --- |
| id | server-generated unique record ID |
| userId | owner from verified session |
| title | user-provided title (fallback to be defined) |
| createdAt | analysis time |
| savedAt | explicit save time |
| expiresAt | retention deadline |
| model | actual provider/model, never credentials |
| editedByUser | record-level edit flag in addition to per-item markings |
| schemaVersion | format version |
| result | single final brief, including excerpts and flags |

Do not store the full transcript, BYOK keys or three duplicate PDF/DOCX/MD files. Only an authenticated user explicitly creates an archive record. Save the current final result, not automatically the original answer. Guest results are temporary and exportable. Editing already archived records was not agreed.

### Retention

Agreed: 30 days from saving; notify 3 days before expiry in account and via email; extend by 30 days from current expiresAt; delete at expiry without renewal. Access, manual delete and re-export are available before expiry.

Proposed technical contract (confirm before implementation): UTC timestamps, deny access to expired entries even if cleanup job is delayed, atomic extension of unexpired entries only, retryable job without systematic notification duplicates, verify physical deletion and account for backups/host retention. Scheduler and email are not yet verified.


## F6 — Фактическое состояние / Actual status (2026-12-22)

Публичный MVP: https://meeting-brief-ten.vercel.app. Деплой c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. 22.12.2026: HTTP 200, три 400 и два 429; два live-сценария и восстановление после 429 пройдены. Облачное раскрытие цитат не проверено; мобильная приёмка отложена. Видео F7 ожидается.

Public MVP: https://meeting-brief-ten.vercel.app. Deployment c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. On 2026-12-22: HTTP 200, three 400 and two 429 responses; two live scenarios and recovery after 429 passed. Cloud excerpt expansion not verified; mobile acceptance deferred. F7 video pending.

[Deployment and quotas](F6-DEPLOYMENT.md) · [User guide](USER-GUIDE.md)
