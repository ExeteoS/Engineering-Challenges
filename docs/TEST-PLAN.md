# План проверок / Test plan

**MB-001 · Revision 0.1 · 2026-12-21**  
**RU** — каноническая версия / **EN** — synchronized translation.  
[Русская версия](#русская-версия) · [English version](#english-version) · [Project README](../README.md)

## Русская версия

**Все проверки ниже — запланированы.** Отдельные mock-проверки раннего закрытого черновика не относятся автоматически к финальной реализации.

| ID | Требования | Проверка и ожидаемый результат |
| --- | --- | --- |
| T01 | MB-01 | Пустое поле и пробелы: уведомление, сетевой вызов отсутствует; сервер отдельно отвергает пустой запрос. |
| T02 | MB-02, 18 | Послать реальный запрос к выбранной бесплатной подходящей DeepSeek через OpenRouter; показать статус модели/результат, не раскрывать ключ. |
| T03 | MB-03 | Медленный подменённый ответ: loading видим, повторный submit не дублирует запрос. |
| T04 | MB-04, 05 | Пример «выпуск в пятницу, Аня макет, Борис форма»: две задачи, пятница только в договорённости; у обеих срок отсутствует. |
| T05 | MB-04, 09 | Встреча без поручений: пустой tasks, явное сообщение; предложения/вопросы не становятся утверждёнными решениями. |
| T06 | MB-05, 10 | Несколько исполнителей для одной задачи, относительный срок, явный и неизвестный порядок; не переносить срок между задачами. |
| T07 | MB-06 | Сбой сети, неверный ключ, quota, timeout, невалидный JSON: безопасное сообщение; текст остаётся, повтор доступен. |
| T08 | MB-16 | Несуществующая цитата/несовпадающий формат отвергается; проверка цитаты не обещает истинность смысла; расшифровка с внедрёнными инструкциями рассматривается как данные. |
| T09 | MB-15, 16 | Редактировать резюме/договорённость/задачу, добавить и удалить задачу; изменения помечены, цитата не подтверждает правку, нового LLM-вызова нет. |
| T10 | MB-11, 12, 13 | Гость экспортирует; API архива без сессии не создаёт запись. Авторизованный не сохраняет автоматически; ручное сохранение создаёт одну запись. |
| T11 | MB-12–14 | Два тестовых аккаунта: попытка чтения/экспорта/продления/удаления чужой записи отвергается сервером и RLS. |
| T12 | MB-14 | Day 0/27/30 с управляемыми часами: уведомление за 3 дня, продление +30 от expiry, удаление без продления, ручное удаление. Повтор/гонка job и продления не удаляют продлённую запись. |
| T13 | MB-17 | Один результат в PDF, DOCX, Markdown: читаемость кириллицы и длинных строк, одинаковые разделы, даты и provenance; нет LLM-вызова. Повторный экспорт архива после обновления страницы. |
| T14 | MB-08 | Desktop/mobile, клавиатура и фокус, читаемый контраст, доступные ошибки, проверка длиннейшего содержания. |
| T15 | MB-18 | Гостевой лимит, недоступная/free модель, BYOK, переключение провайдера; нет автоматического платного вызова и утечки ключа в bundle/ответ/логи. |
| T16 | MB-07 | С нуля установить зависимости, запустить по README, проверить публичную ссылку гостем; видео с камерой, показать архитектуру и ограничения. |

### Методика и доказательства

Vitest: чистые функции, контракт и mock HTTP; Playwright: пользовательские состояния и сквозные сценарии. Реальные тесты провайдера/почты/развёртывания отдельно от mock и только при доступе. Проверка retention с управляемыми часами, а не ожиданием месяца. Каждый запуск фиксирует дату, branch/commit, точную команду и фактический результат, ограничения, список changed files. Запросы live — только после согласованного подключения и лимитов. Никаких ключей/личных данных в артефактах.

### Приёмка

Обязательное ядро MB-01–07 отдельно от расширений. Для результата: PLANNED / NOT TESTED / PASS / PARTIAL / FAIL; PASS только при фактической проверке на зафиксированном commit. Публикация спецификации не является прохождением. Итоговое решение о приёмке — владелец.

---

## English version

**All checks below are planned.** Mock checks of the earlier private draft do not automatically apply to the final implementation.

| ID | Requirements | Test and expected behavior |
| --- | --- | --- |
| T01 | MB-01 | Empty and whitespace: visible notice; no network call; server separately rejects empty input. |
| T02 | MB-02, 18 | Real request to selected free, appropriate frontier DeepSeek via OpenRouter; show model/result without leaking key. |
| T03 | MB-03 | Delayed mocked response: visible loading, duplicate submit does not duplicate request. |
| T04 | MB-04, 05 | Example “release Friday, Anya mockup, Boris form”: two tasks; Friday only in agreement; both deadlines absent. |
| T05 | MB-04, 09 | No assignments: empty tasks, explicit message; proposals/questions not promoted to approved decisions. |
| T06 | MB-05, 10 | Multiple assignees, relative deadline, explicit and unknown order; do not transfer deadline between tasks. |
| T07 | MB-06 | Network outage, invalid key, quota, timeout, invalid JSON: safe error; retain text and allow retry. |
| T08 | MB-16 | Fabricated excerpt/invalid schema rejected; literal quote does not prove meaning; injected instructions in transcript treated as data. |
| T09 | MB-15, 16 | Edit summary/agreement/task, add/delete task; mark edits, quote not proof of edited text, no new LLM call. |
| T10 | MB-11, 12, 13 | Guest exports; unauthenticated archive API does not create record. Authenticated analysis does not auto-save; explicit save creates one record. |
| T11 | MB-12–14 | Two test accounts: attempts to read/export/extend/delete another's record rejected by server and RLS. |
| T12 | MB-14 | Day 0/27/30 with controlled clock: notify 3 days before, extend +30 from expiry, delete without renewal, manual delete. Retried job/extension race does not delete renewed entry. |
| T13 | MB-17 | Single result in PDF/DOCX/Markdown: readable Cyrillic and long lines, same sections, dates and provenance; no model call. Re-export archive after page reload. |
| T14 | MB-08 | Desktop/mobile, keyboard and focus, readable contrast, accessible errors, longest content. |
| T15 | MB-18 | Guest quota, unavailable free model, BYOK, provider switching; no automatic paid call or key leakage in bundle/response/logs. |
| T16 | MB-07 | Fresh dependency installation and README launch, public guest check; webcam-on video presenting architecture and limits. |

### Method and evidence

Vitest for pure functions, contract and mock HTTP; Playwright for UI states and end-to-end flows. Actual provider/email/deployment tests separate from mocks and only with access. Retention uses controlled clocks rather than waiting a month. Record date, branch/commit, exact command and observed result, limits and changed files. Live calls only after approval of access and limits. No keys or personal data in artifacts.

### Acceptance

Mandatory core MB-01–07 is separate from extensions. Statuses: PLANNED / NOT TESTED / PASS / PARTIAL / FAIL; PASS requires real verification at a recorded commit. Publishing specifications is not passing a test. Owner makes final acceptance decision.
