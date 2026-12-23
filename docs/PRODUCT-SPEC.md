# Продуктовая спецификация / Product specification

**MB-001 · Revision 0.7 · 2026-12-22**
**RU** — каноническая версия / **EN** — synchronized translation.  
[Русская версия](#русская-версия) · [English version](#english-version) · [Project README](../README.md)

## Русская версия

**Границы текущего MVP (Revision 0.7):**
MB-01–MB-10 обязательны для текущей реализации.
MB-16 применяется к исходным цитатам, MB-18 — к бесплатной
серверной интеграции Groq (бесплатная квота аккаунта подтверждена на 2026-12-22).
MB-11–MB-15, MB-17, редактирование в MB-16 и BYOK/Ollama
в MB-18 относятся к Post-MVP.
Ниже сохранены перспективные требования, но они
не являются обязательствами текущего релиза.

### Цель и границы

Перевести неструктурированный текст встречи в проверяемый протокол. Модель анализирует, а не принимает решения за людей. Основа — требования тестового задания (пересказ; без данных нанимателя). Статус реализации и доказательства приведены в ROADMAP.md.

Решение F4: владелец согласовал Groq вместо OpenRouter/DeepSeek из-за недоступной авторизации и отсутствия бесплатной DeepSeek в полученном каталоге. MB-02 сохраняет исходное требование задания; соответствие GPT-OSS критерию фронтирной модели не подтверждено. F4 реализовал серверную часть, F5 подключил клиент. Мобильная адаптация и её приёмка отложены в Post-MVP; desktop остаётся целью MVP.

### Обязательное ядро задания

| ID | Требование |
| --- | --- |
| MB-01 | Поле расшифровки и кнопка обработки. Пустая строка и пробельный ввод: понятное уведомление, фокус на поле, запрос не уходит на сервер. |
| MB-02 | Клиент передаёт текст backend; backend обращается к реальной фронтирной модели OpenAI, Anthropic или DeepSeek и возвращает структурированный результат. |
| MB-03 | При запросе виден индикатор загрузки; повторное нажатие не порождает параллельный запрос. |
| MB-04 | Резюме и задачи представлены раздельно; при отсутствии задач отображается явное сообщение. |
| MB-05 | Ответственные и сроки только явно установленные для конкретной задачи. Общий срок выпуска не является сроком отдельной задачи. |
| MB-06 | При ошибке — понятное предупреждение и возможность повторить запрос; исходный текст сохраняется в текущем рабочем сеансе. |
| MB-07 | Публично проверяемое развёртывание, исходники, README (запуск, зависимости, переменные окружения, решения, ограничения и улучшения), видео с включённой камерой и объяснением продукта. |

### Дополнения MVP и перспективные требования

| ID | Требование |
| --- | --- |
| MB-08 | Тёмный графитовый интерфейс с мягким янтарным акцентом, кратким объяснением приложения, трёхколоночным рабочим пространством и широким блоком задач ниже. |
| MB-09 | Третья колонка: принятые договорённости и нерешённые вопросы раздельно. Не выдавать предложения за решения. |
| MB-10 | План задач: несколько ответственных, исходная формулировка срока, последовательность лишь если явно определена разговором; неизвестное не подменять догадкой. |
| MB-11 | Гость анализирует, исправляет и скачивает результат без регистрации; постоянный архив отсутствует. |
| MB-12 | Вход/регистрация по электронной почте; зарегистрированный пользователь имеет личный архив и все гостевые возможности. |
| MB-13 | Сохранение только по явной команде пользователя. Храним структурированный результат и подтверждающие фрагменты, но не полный исходный текст и не три отдельные копии файла. |
| MB-14 | Хранение 30 дней; уведомление за 3 дня; при отсутствии продления удаление по окончании срока. Продлить на 30 дней от текущей даты окончания; ручное удаление и экспорт в любое время до истечения. Уведомления в ЛК и по email. |
| MB-15 | Пользователь может редактировать протокол, добавлять и удалять задачи перед сохранением или экспортом; правки не вызывают LLM. |
| MB-16 | Для договорённостей и задач — раскрываемые исходные фрагменты. Проверка буквального присутствия в тексте; правки помечаются, цитата не представляется подтверждением изменённого текста. |
| MB-17 | PDF, DOCX, Markdown формируются из единого итогового результата; повторный экспорт из архива без вызова модели. |
| MB-18 | Гостевой режим через Groq с GPT-OSS 120B; бесплатная квота аккаунта подтверждена на 2026-12-22; BYOK для собственных ключей. Ollama — позднее, не обязательство первой версии. |

### Сценарий и состояния

Открыть → вставить текст → проверить ввод → обработка → результат или ошибка → ручная проверка/редактирование → экспорт и, если есть авторизованная сессия, явное сохранение. У гостя архив недоступен. Архив: открыть → повторно экспортировать, продлить или удалить. При истечении — доступ прекращается и запись удаляется.

### Не входит в принятую базу

Аудиораспознавание, загрузка аудио, автоматическая отправка поручений, планирование сроков, интеграции с CRM, многопользовательское редактирование, хранение полных расшифровок, персональные API-ключи в базе. Не реализовывать без отдельного согласования.

### Условия использования

Для MB-001 действует [лицензия для оценки](../LICENSE.md). Она охватывает исходники, оформление и документацию, а также определяет условия публичной демонстрации.

### Открытые решения

Точный способ email-входа (OTP/ссылка/пароль), ограничения длины текста и гостевых запросов, конкретный публичный модельный маршрут, доступность бесплатного хостинга/SMTP/планировщика, срок ожидания запроса и правила повторной попытки. Сохранение изменений уже архивированной записи отдельно не согласовано; в первой версии не обещается.

---

## English version

**Current MVP scope (Revision 0.7):**
MB-01–MB-10 are in scope.
MB-16 applies to original excerpts; MB-18 applies to free
server-side Groq integration (account free quota confirmed on 2026-12-22).
MB-11–MB-15, MB-17, edit provenance in MB-16 and BYOK/Ollama
in MB-18 are Post-MVP.
Future requirements are retained below but are not
current-release commitments.

### Objective and boundaries

Transform unstructured meeting text into a verifiable brief. The model analyzes; it does not make decisions on behalf of participants. The assignment requirements below are paraphrased without employer data. Implementation status and evidence are listed in ROADMAP.md.

F4 decision: the owner approved Groq instead of OpenRouter/DeepSeek because authorization was blocked and the retrieved catalog lacked free DeepSeek. MB-02 retains the original assignment requirement; GPT-OSS frontier-model compliance is unverified. F4 implemented the backend; F5 connected the client. Mobile adaptation and acceptance are deferred to Post-MVP; desktop remains the MVP target.

### Mandatory assignment core

| ID | Requirement |
| --- | --- |
| MB-01 | Transcript input and analyze button. Empty or whitespace-only input produces a clear notice and focus; no server request. |
| MB-02 | Client delivers text to backend; backend calls a real frontier OpenAI, Anthropic or DeepSeek model and returns structured output. |
| MB-03 | Visible loading indicator; repeated activation must not cause parallel duplicate requests. |
| MB-04 | Separate summary and tasks; explicitly state when no tasks were discussed. |
| MB-05 | Assignees and deadlines only when explicitly stated for the particular task. A global release date is not a task deadline. |
| MB-06 | Clear errors and retry; retain the transcript in the current working session. |
| MB-07 | Publicly testable deployment, source code, README (setup, dependencies, environment, decisions, limitations and improvements), and webcam-on video explaining the product. |

### MVP additions and future requirements

| ID | Requirement |
| --- | --- |
| MB-08 | Dark graphite interface with soft amber accents, concise product explanation, three workspace columns and full-width tasks below. |
| MB-09 | Third column: agreements and unresolved questions, distinguished from one another. Do not treat proposals as decisions. |
| MB-10 | Several assignees, original deadline wording, sequence only if explicitly established; do not infer missing information. |
| MB-11 | Guests can analyze, edit and export without registration; no persistent archive. |
| MB-12 | Email registration/sign-in; authenticated users have a personal archive and all guest capabilities. |
| MB-13 | Save only on explicit action. Store structured results and supporting excerpts, not the full transcript or three separate copies of the export. |
| MB-14 | 30-day retention; notify 3 days before expiry; delete at expiry unless extended. Extend by 30 days from the existing expiry; manual delete/export at any time before expiry. In-account and email notifications. |
| MB-15 | User can edit the brief, add and remove tasks before saving or exporting; edits do not invoke the LLM. |
| MB-16 | Expandable original excerpts for agreements and tasks. Verify literal presence in transcript; mark edits, and do not represent old quotes as proof of edited text. |
| MB-17 | PDF, DOCX and Markdown generated from a single final result; re-export archived records without calling the model. |
| MB-18 | Guest access via Groq with GPT-OSS 120B; account free quota confirmed on 2026-12-22; BYOK for personal keys. Ollama is a later option, not a first-version commitment. |

### Flow and states

Open → enter text → validate → processing → result or error → human review/edit → export and, with an authenticated session, explicit save. Guest archive is unavailable. Archive: open → re-export, extend or delete. At expiry access stops and the record is deleted.

### Outside agreed baseline

Audio transcription/upload, automatic task dispatch, invented scheduling, CRM integrations, collaborative editing, full transcript persistence, or personal API-key storage. Do not implement without approval.

### Terms of use

The [evaluation license](../LICENSE.md) for MB-001 covers source code, design and documentation and sets the public demo terms.

### Open decisions

Exact email authentication method (OTP/link/password), input and guest quotas, specific public model route, free hosting/SMTP/scheduler availability, request timeouts and retry details. Editing an already archived record was not separately agreed and is not promised for version one.


## F6 — Фактическое состояние / Actual status (2026-12-22)

Публичный MVP: https://meeting-brief-ten.vercel.app. Деплой c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. 22.12.2026: HTTP 200, три 400 и два 429; два live-сценария и восстановление после 429 пройдены. Облачное раскрытие цитат не проверено; мобильная приёмка отложена. Видео F7 ожидается.

Public MVP: https://meeting-brief-ten.vercel.app. Deployment c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. On 2026-12-22: HTTP 200, three 400 and two 429 responses; two live scenarios and recovery after 429 passed. Cloud excerpt expansion not verified; mobile acceptance deferred. F7 video pending.

[Deployment and quotas](F6-DEPLOYMENT.md) · [User guide](USER-GUIDE.md)
