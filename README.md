# Meeting Brief

**MB-001 · Engineering Challenges · Fullstack / AI integration**  
**Status / Статус:** Specification accepted · Implementation and public demo pending.

[Русский](#русская-версия) · [English](#english-version) · [Общий каталог / Portfolio index](https://github.com/ExeteoS/Engineering-Challenges/blob/main/PORTFOLIO.md)

## Русская версия

Meeting Brief преобразует текстовую расшифровку встречи в структурированный протокол: резюме, договорённости, нерешённые вопросы и план действий. Пользователь проверяет и редактирует выводы, экспортирует их в PDF, DOCX или Markdown. Гости не получают постоянного архива; зарегистрированные пользователи могут явно сохранять результаты на 30 дней.

**Инженерный кейс:** самостоятельное тестовое задание для Junior Fullstack. Обязательное ядро — серверное обращение к реальной модели OpenAI, Anthropic или DeepSeek, корректная валидация, состояние загрузки, обработка ошибок и честное выделение задач. Дополнения — авторский интерфейс, human-in-the-loop, provenance, архив и экспорт.

**Статус:** функциональные решения и базовый стек согласованы. Исходный код окончательной версии, тесты, интеграция OpenRouter и публичное развёртывание ещё не представлены в этой ветке. Ранее подготовленный закрытый черновик — только отправная точка, не подтверждение готовности продукта. Бесплатный публичный режим планируется, его доступность и лимиты предстоит проверить.

## English version

Meeting Brief transforms a meeting transcript into a structured brief: summary, agreements, unresolved questions and action items. Users review and edit findings, then export PDF, DOCX or Markdown. Guests have no persistent archive; authenticated users can explicitly save results for 30 days.

**Engineering case:** an independent Junior Fullstack technical assignment. The required core is a server-side call to a real OpenAI, Anthropic or DeepSeek model, input validation, loading and error recovery, and faithful action-item extraction. Extensions include an original UI, human-in-the-loop review, provenance, archive and export.

**Status:** functional decisions and the base stack are agreed. Final implementation, tests, OpenRouter integration and public deployment are not yet present on this branch. A previously prepared private draft is a reference, not proof of product readiness. Free public access is planned; availability and limits require verification.

## Документация / Documentation

| Документ / Document | Назначение / Purpose |
| --- | --- |
| [PRODUCT-SPEC](docs/PRODUCT-SPEC.md) | Требования и границы / Requirements and scope |
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Стек, компоненты и потоки / Stack, components, flows |
| [DATA-CONTRACT](docs/DATA-CONTRACT.md) | Схема, происхождение, архив / Schema, provenance, archive |
| [DESIGN-SYSTEM](docs/DESIGN-SYSTEM.md) | Визуальный стиль и состояния / Visual design and states |
| [ROADMAP](docs/ROADMAP.md) | Этапы, обучение и открытые решения / Stages, learning and decisions |
| [TEST-PLAN](docs/TEST-PLAN.md) | Приёмка и проверка / Acceptance and verification |
| [AGENTS](AGENTS.md) | Правила работы / Agent rules |

## Запуск / Running

Пока только спецификации. Инструкция запуска, список переменных окружения, фактическое время разработки, инструменты и результаты проверок будут добавлены после реализации. Не требуется API-ключ для чтения документации.

Specifications only at this stage. Setup, environment variables, actual development time, tools and verification results will be documented after implementation. No API key is required to read these documents.

**Автор / Author:** Yaroslav (ExeteoS) Bogdanovich. AI-assisted engineering; implementation and validation claims will be supported by evidence.
