# AGENTS — Meeting Brief

**MB-001 · Revision 0.1 · 2026-12-21**  
RU is canonical; English is a synchronized translation. [Project README](README.md)

## Русская версия

### Область и порядок источников

Работа только в `ExeteoS/Engineering-Challenges`, ветка `project/meeting-brief` для данного приложения. `main` — каталог портфолио, не место разработки. Не трогать другие ветки/репозитории, включая Loom of Echo. Перед задачей прочитать этот файл, [PRODUCT-SPEC](docs/PRODUCT-SPEC.md), [ARCHITECTURE](docs/ARCHITECTURE.md), [DATA-CONTRACT](docs/DATA-CONTRACT.md), [ROADMAP](docs/ROADMAP.md) и релевантные [DESIGN-SYSTEM](docs/DESIGN-SYSTEM.md)/[TEST-PLAN](docs/TEST-PLAN.md). Решение владельца и утверждённая спецификация выше предложений агента; при конфликте остановиться, назвать источники и запросить решение. Открытые вопросы ROADMAP не считать принятыми решениями.

### Исполнение

Одна задача — одна цель. Проверить repo, branch, HEAD, рабочее дерево; определить разрешённые файлы и критерии. Прочитать исходники до изменений. Минимальный понятный патч, без побочных рефакторингов, самовольных зависимостей, API, изменения схемы или расширения scope. При неожиданном состоянии, конфликте, недоступном источнике или необходимости расширить полномочия — STOP/REPORT, запрос владельцу. Не запускать длительные проверки без согласования. Ревью не заменять отчётом агента.

### Обучение и исходный код

Осмысленные имена, разделение ответственности, комментарии на русском для важных решений/инвариантов/неочевидной логики; не комментировать очевидные строки. Объяснять владельцу назначение файлов, путь пользовательского запроса, границы данных, причину выбора и альтернативы. После этапа предоставить короткий пример самостоятельной проверки понимания. Не выдавать сгенерированный код за ручное авторство владельца; фиксировать реальную AI-assisted работу и принятые им решения.

### Git и публикация

Разрешения на edit, commit, push, создание веток и destructive operations независимы. Не выполнять Git-write, если владелец прямо не согласовал операцию и scope; не force-push, reset --hard, clean или автослияние. Один редактор на пересекающиеся файлы. Commit должен описывать цель, роль/исполнителя, идентификатор задачи и проверку; в отдельном отчёте — branch/HEAD, changed files, diff, фактически запущенные команды, наблюдаемые результаты, непроверенное, открытые риски. Проектные решения изменять только с согласованием. RU/EN обновлять вместе, при отставании явно указать. Публичный статус не превышает доказательства.

### Данные и тестирование

Никогда не публиковать ключи, пароли, реальные пользовательские расшифровки или личные данные. `.env.example` содержит только имена/безопасные примеры переменных. Реальные LLM-вызовы и изменение хостинга/базы — отдельное согласование. Mock-тест не равен live-тесту. Лимиты и бесплатные тарифы проверить до публикации. Не выдавать статический пример за AI-генерацию.

## English version

### Scope and source priority

Work only in `ExeteoS/Engineering-Challenges`, branch `project/meeting-brief` for this app. `main` is the portfolio index, not development. Do not touch other branches/repos, including Loom of Echo. Before a task read this file, [PRODUCT-SPEC](docs/PRODUCT-SPEC.md), [ARCHITECTURE](docs/ARCHITECTURE.md), [DATA-CONTRACT](docs/DATA-CONTRACT.md), [ROADMAP](docs/ROADMAP.md) and relevant [DESIGN-SYSTEM](docs/DESIGN-SYSTEM.md)/[TEST-PLAN](docs/TEST-PLAN.md). Owner decisions and accepted specification outrank agent proposals; stop on conflicts, identify sources and request resolution. ROADMAP open decisions are not accepted contracts.

### Execution

One task, one objective. Verify repo, branch, HEAD and working tree; identify authorized files and acceptance criteria. Inspect sources before edits. Minimal clear patch; no incidental refactors, unapproved dependencies, APIs, schema changes or scope expansion. On unexpected state, conflict, unavailable source or need for more permission: STOP/REPORT and ask owner. No long test runs without agreement. Agent report is not independent review.

### Learning and source

Meaningful names, separate responsibilities, Russian comments explaining important decisions/invariants/non-obvious logic; avoid comments that restate obvious code. Explain file roles, request flow, data boundaries, choices and alternatives to owner. Provide a short understanding check after a stage. Do not claim generated code was manually authored by owner; record actual AI-assisted work and owner decisions.

### Git and publication

Edit, commit, push, branch creation and destructive actions are separately authorized. No Git-write without explicit operation and scope approval, force-push, reset --hard, clean or automatic conflict merges. One editor per overlapping file set. Commit identifies objective, role/executor, task ID and verification; report branch/HEAD, changed files, diff, executed commands, observed results, unverified items and risks. Change project decisions only after approval. Update RU/EN together, explicitly mark lag if necessary. Public status cannot exceed evidence.

### Data and tests

Never publish keys, passwords, real user transcripts or personal data. `.env.example` contains names/safe examples only. Live LLM calls and hosting/database changes require separate authorization. Mock tests do not equal live tests. Verify quotas and free tiers before release. Never present static examples as AI generation.
