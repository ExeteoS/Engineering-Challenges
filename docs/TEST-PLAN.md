# План проверок / Test plan

**MB-001 · Revision 0.8 · 2026-12-23**
**RU** — каноническая версия / **EN** — synchronized translation.
[Русская версия](#русская-версия) · [English version](#english-version) · [Project README](../README.md)

## Русская версия

**Revision 0.7:** обязательные проверки относятся к MVP.
T09–T13 отложены. Vitest и Playwright остаются кандидатами,
а не установленными зависимостями. Ручная проверка Mock
не доказывает корректность реальной модели.
Доказательства F2 приведены в ROADMAP.md.

**Таблица ниже описывает план приёмки; фактические результаты F3–F5 приведены отдельно.** Отдельные mock-проверки раннего закрытого черновика не относятся автоматически к финальной реализации.

| ID | Требования | Проверка и ожидаемый результат |
| --- | --- | --- |
| T01 | MB-01 | Пустое поле и пробелы: уведомление, сетевой вызов отсутствует; сервер отдельно отвергает пустой запрос. |
| T02 | MB-02, 18 | Послать реальный запрос к GPT-OSS 120B через Groq; показать статус модели/результат, не раскрывать ключ. |
| T03 | MB-03 | Медленный подменённый ответ: loading видим, повторный submit не дублирует запрос. |
| T04 | MB-04, 05 | Пример «выпуск в пятницу, Аня макет, Борис форма»: две задачи, пятница только в договорённости; у обеих срок отсутствует. |
| T05 | MB-04, 09 | Встреча без поручений: пустой tasks, явное сообщение; предложения/вопросы не становятся утверждёнными решениями. |
| T06 | MB-05, 10 | Несколько исполнителей для одной задачи, относительный срок, явный и неизвестный порядок; не переносить срок между задачами. |
| T07 | MB-06 | Сбой сети, неверный ключ, quota, timeout, невалидный JSON: безопасное сообщение; текст остаётся, повтор доступен. |
| T08 | MB-16 | Несуществующая цитата/несовпадающий формат отвергается; проверка цитаты не обещает истинность смысла; расшифровка с внедрёнными инструкциями рассматривается как данные. |
| T09 | MB-15, 16 | **Post-MVP:** Редактировать резюме/договорённость/задачу, добавить и удалить задачу; изменения помечены, цитата не подтверждает правку, нового LLM-вызова нет. |
| T10 | MB-11, 12, 13 | **Post-MVP:** Гость экспортирует; API архива без сессии не создаёт запись. Авторизованный не сохраняет автоматически; ручное сохранение создаёт одну запись. |
| T11 | MB-12–14 | **Post-MVP:** Два тестовых аккаунта: попытка чтения/экспорта/продления/удаления чужой записи отвергается сервером и RLS. |
| T12 | MB-14 | **Post-MVP:** Day 0/27/30 с управляемыми часами: уведомление за 3 дня, продление +30 от expiry, удаление без продления, ручное удаление. Повтор/гонка job и продления не удаляют продлённую запись. |
| T13 | MB-17 | **Post-MVP:** Один результат в PDF, DOCX, Markdown: читаемость кириллицы и длинных строк, одинаковые разделы, даты и provenance; нет LLM-вызова. Повторный экспорт архива после обновления страницы. |
| T14 | MB-08 | Базовая проверка desktop, читаемости, фокуса и ошибок. Mobile и расширенный аудит: Post-MVP. |
| T15 | MB-18 | Бесплатные лимиты, недоступная модель, защита ключа в bundle/ответах/логах, отсутствие платного fallback. BYOK и выбор провайдера: Post-MVP. |
| T16 | MB-07 | С нуля установить зависимости, запустить по README, проверить публичную ссылку гостем; видео с камерой, показать архитектуру и ограничения. |

### Доказательства F3 (2026-12-22)

Реализация: `d205c1b`, ветка `project/meeting-brief`. Локальные проверки владельца: `npm run typecheck && npm run build` — PASS; `npm run start -- --hostname 127.0.0.1` — PASS. Node с `--experimental-strip-types`: 12/12 регрессионных проверок схемы/цитат и 3/3 границы размера (39999, 40000, 40001). Python urllib: production API 8/8 (две фикстуры, пустой ввод, неверный тип, отсутствующее поле, превышение лимита, неизвестный текст, неверный JSON). Это частичные доказательства T01, T04–T08, не полная приёмка требований. Скрипты выполнялись интерактивно и не сохранены в репозитории. Реальная LLM, инъекции, сетевые ошибки, сквозное отклонение повреждённого ответа и нагрузка не проверены.

### Доказательства F4 (2026-12-22)

Реализация `6b681ba`: typecheck и production build PASS (компиляция 10,4 с); запуск 245 мс. Два live POST /api/analyze: две задачи с несколькими ответственными и зависимостью; встреча без задач, отклонённое предложение и открытый вопрос. 6/6 цитат дословны. Срок «к среде» нормализован до «среда»: MB-10 частично. Пустой ввод и неверный JSON 400, превышение 413; отсутствие ключа PASS по подтверждению владельца. Сетевые отказы, quota, timeout, повреждённый ответ провайдера, английский live, injection, bundle/log audit, мобильная приёмка и бесплатная квота не проверены. Полный нормативный preflight не завершён. UI/API — F5; защита публичной квоты и HTTP-тела — F6. Интерактивные тесты, не сохранённые скрипты.

### Доказательства F5 (2026-12-22)

`12d8a12`: typecheck и production build PASS (компиляция 1003 мс, TypeScript 492 мс, запуск 221 мс). Скриншоты двух live-сценариев подтверждают резюме, договорённости, вопросы, две задачи с ответственными и отсутствие задач во втором сценарии; desktop и раскрытые цитаты проверены. Пустой ввод, offline-ошибка, сохранение текста и повтор подтверждены владельцем. MB-10 PARTIAL: зависимость осталась в описании, поле порядка пустое; формулировка срока варьируется. Инструментальный тест параллельных запросов, серверные сетевые отказы, quota/timeout, аудит секретов в bundle/logs и публичная защита не подтверждены. Mobile — Post-MVP по решению владельца. Полный нормативный preflight не подтверждён.

### Доказательства F6.2 (2026-12-22)

`a48d705`: 9/9 HTTP-проверок тела (включая 2 chunked), 4/4 mock-проверок адаптеров, 3/3 прямых проверок маршрута с подменой fetch (429, 503→500, без повторов). Typecheck, diff-check, production build PASS; компиляция 7,9 с, запуск 237 мс. Скриншот UI с искусственным 429 подтверждает сообщение, сохранение текста и кнопку повтора. Клиентские повторы отдельно не измерены. Реальная квота не исчерпывалась; WAF, публичный деплой и полный аудит секретов ожидаются. Скрипты интерактивные, не сохранены. Полный нормативный preflight не подтверждён.

### Методика и доказательства

Vitest: чистые функции, контракт и mock HTTP; Playwright: пользовательские состояния и сквозные сценарии. Реальные тесты провайдера/почты/развёртывания отдельно от mock и только при доступе. Проверка retention с управляемыми часами, а не ожиданием месяца. Каждый запуск фиксирует дату, branch/commit, точную команду и фактический результат, ограничения, список changed files. Запросы live — только после согласованного подключения и лимитов. Никаких ключей/личных данных в артефактах.

### Приёмка

Обязательное ядро MB-01–07 отдельно от расширений. Для результата: PLANNED / NOT TESTED / PASS / PARTIAL / FAIL; PASS только при фактической проверке на зафиксированном commit. Публикация спецификации не является прохождением. Итоговое решение о приёмке — владелец.

---


## English version

**Revision 0.7:** required checks cover the MVP.
T09–T13 are deferred. Vitest and Playwright remain candidates,
not installed dependencies. Manual mock checks do not prove
live model correctness. F2 evidence is listed in ROADMAP.md.

**The table below describes the acceptance plan; observed F3–F5 results are recorded separately.** Mock checks of the earlier private draft do not automatically apply to the final implementation.

| ID | Requirements | Test and expected behavior |
| --- | --- | --- |
| T01 | MB-01 | Empty and whitespace: visible notice; no network call; server separately rejects empty input. |
| T02 | MB-02, 18 | Real request to GPT-OSS 120B via Groq; show model/result without leaking key. |
| T03 | MB-03 | Delayed mocked response: visible loading, duplicate submit does not duplicate request. |
| T04 | MB-04, 05 | Example “release Friday, Anya mockup, Boris form”: two tasks; Friday only in agreement; both deadlines absent. |
| T05 | MB-04, 09 | No assignments: empty tasks, explicit message; proposals/questions not promoted to approved decisions. |
| T06 | MB-05, 10 | Multiple assignees, relative deadline, explicit and unknown order; do not transfer deadline between tasks. |
| T07 | MB-06 | Network outage, invalid key, quota, timeout, invalid JSON: safe error; retain text and allow retry. |
| T08 | MB-16 | Fabricated excerpt/invalid schema rejected; literal quote does not prove meaning; injected instructions in transcript treated as data. |
| T09 | MB-15, 16 | **Post-MVP:** Edit summary/agreement/task, add/delete task; mark edits, quote not proof of edited text, no new LLM call. |
| T10 | MB-11, 12, 13 | **Post-MVP:** Guest exports; unauthenticated archive API does not create record. Authenticated analysis does not auto-save; explicit save creates one record. |
| T11 | MB-12–14 | **Post-MVP:** Two test accounts: attempts to read/export/extend/delete another's record rejected by server and RLS. |
| T12 | MB-14 | **Post-MVP:** Day 0/27/30 with controlled clock: notify 3 days before, extend +30 from expiry, delete without renewal, manual delete. Retried job/extension race does not delete renewed entry. |
| T13 | MB-17 | **Post-MVP:** Single result in PDF/DOCX/Markdown: readable Cyrillic and long lines, same sections, dates and provenance; no model call. Re-export archive after page reload. |
| T14 | MB-08 | Basic desktop, readability, focus and error checks. Mobile and extended audit: Post-MVP. |
| T15 | MB-18 | Free quotas, unavailable model, key security in bundle/responses/logs, no paid fallback. BYOK and provider selection: Post-MVP. |
| T16 | MB-07 | Fresh dependency installation and README launch, public guest check; webcam-on video presenting architecture and limits. |

### F3 evidence (2026-12-22)

Implementation: `d205c1b`, branch `project/meeting-brief`. Owner's local checks: `npm run typecheck && npm run build` — PASS; `npm run start -- --hostname 127.0.0.1` — PASS. Node with `--experimental-strip-types`: 12/12 schema/excerpt regression checks and 3/3 size boundaries (39999, 40000, 40001). Python urllib: production API 8/8 (two fixtures, empty input, wrong type, missing field, oversized input, unknown transcript, invalid JSON). Partial evidence for T01, T04–T08, not full acceptance. Scripts were run interactively and are not retained in the repository. Live LLM, injection, network errors, end-to-end invalid provider output rejection and load remain untested.

### F4 evidence (2026-12-22)

Implementation `6b681ba`: typecheck and production build PASS (compile 10.4 s); startup 245 ms. Two live POST /api/analyze scenarios: two tasks with multiple assignees and dependency; no tasks, rejected proposal and open question. 6/6 literal excerpts. Deadline wording normalized from “by Wednesday” to “Wednesday”: MB-10 partial. Blank input and invalid JSON 400, oversized 413; missing key PASS per owner confirmation. Network failures, quota, timeout, invalid provider output, English live, injection, bundle/log audit, mobile acceptance and free quota untested. Full normative preflight incomplete. UI/API at F5; public quota and raw body protection at F6. Interactive tests, no retained scripts.

### F5 evidence (2026-12-22)

`12d8a12`: typecheck and production build PASS (compile 1003 ms, TypeScript 492 ms, startup 221 ms). Screenshots of two live scenarios confirm summary, decisions, questions, two assigned tasks and no tasks in the second scenario; desktop and expanded excerpts reviewed. Empty input, offline error, input retention and retry confirmed by owner. MB-10 PARTIAL: dependency retained in description but order field empty; deadline wording varies. Instrumented duplicate-request test, server network failures, quota/timeout, bundle/log secret audit and public protection unverified. Mobile deferred to Post-MVP by owner. Full normative preflight unconfirmed.

### F6.2 evidence (2026-12-22)

`a48d705`: 9/9 HTTP body checks (including 2 chunked), 4/4 mocked adapter checks, 3/3 direct route checks with mocked fetch (429, 503→500, no retries). Typecheck, diff-check and production build PASS; compile 7.9 s, startup 237 ms. Simulated 429 UI screenshot confirms notice, retained input and retry button. Client retries not separately instrumented. Real quota was not exhausted; WAF, public deployment and full secret audit pending. Interactive scripts not retained. Full normative preflight unconfirmed.

### Method and evidence

Vitest for pure functions, contract and mock HTTP; Playwright for UI states and end-to-end flows. Actual provider/email/deployment tests separate from mocks and only with access. Retention uses controlled clocks rather than waiting a month. Record date, branch/commit, exact command and observed result, limits and changed files. Live calls only after approval of access and limits. No keys or personal data in artifacts.

### Acceptance

Mandatory core MB-01–07 is separate from extensions. Statuses: PLANNED / NOT TESTED / PASS / PARTIAL / FAIL; PASS requires real verification at a recorded commit. Publishing specifications is not passing a test. Owner makes final acceptance decision.


## F6 — Фактическое состояние / Actual status (2026-12-22)

Публичный MVP: https://meeting-brief-ten.vercel.app. Деплой c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. 22.12.2026: HTTP 200, три 400 и два 429; два live-сценария и восстановление после 429 пройдены. Облачное раскрытие цитат не проверено; мобильная приёмка отложена. Видео F7 ожидается.

Public MVP: https://meeting-brief-ten.vercel.app. Deployment c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. On 2026-12-22: HTTP 200, three 400 and two 429 responses; two live scenarios and recovery after 429 passed. Cloud excerpt expansion not verified; mobile acceptance deferred. F7 video pending.

[Deployment and quotas](F6-DEPLOYMENT.md) · [User guide](USER-GUIDE.md)

## F6 — Повторная проверка WAF / WAF retest (2026-12-23)

Владелец: 12 пустых POST к публичному `/api/analyze` после изменения порога с 3 до 10 запросов за 60 секунд на IP. 01–10: HTTP 400; 11–12: HTTP 429. PASS. Команда и ограничения: [F6-DEPLOYMENT](F6-DEPLOYMENT.md). Реальная LLM не тестировалась в этой проверке.

Owner: 12 empty POST requests to public `/api/analyze` after increasing the threshold from 3 to 10 requests per 60 seconds per IP. 01–10: HTTP 400; 11–12: HTTP 429. PASS. Command and limitations: [F6-DEPLOYMENT](F6-DEPLOYMENT.md). No live LLM test was performed in this check.
