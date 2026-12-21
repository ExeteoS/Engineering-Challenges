# Meeting Brief

**MB-001 · Engineering Challenges · Fullstack / AI integration**  
**Status / Статус:** F1 locally verified · Product implementation pending.

[Русский](#русская-версия) · [English](#english-version) · [Общий каталог / Portfolio index](https://github.com/ExeteoS/Engineering-Challenges/blob/main/PORTFOLIO.md)

## Русская версия

Meeting Brief преобразует текстовую расшифровку встречи в структурированный протокол: резюме, договорённости, нерешённые вопросы и план действий. Пользователь проверяет и редактирует выводы, экспортирует их в PDF, DOCX или Markdown. Гости не получают постоянного архива; зарегистрированные пользователи могут явно сохранять результаты на 30 дней.

**Инженерный кейс:** самостоятельное тестовое задание для Junior Fullstack. Обязательное ядро — серверное обращение к реальной модели OpenAI, Anthropic или DeepSeek, корректная валидация, состояние загрузки, обработка ошибок и честное выделение задач. Дополнения — авторский интерфейс, human-in-the-loop, provenance, архив и экспорт.

**Статус:** функциональные решения и базовый стек согласованы. Технический каркас Next.js создан и проверен локально. Функциональная реализация, интеграционные тесты, OpenRouter и публичное развёртывание предстоят. Ранее подготовленный закрытый черновик — только отправная точка, не подтверждение готовности продукта. Бесплатный публичный режим планируется, его доступность и лимиты предстоит проверить.

## English version

Meeting Brief transforms a meeting transcript into a structured brief: summary, agreements, unresolved questions and action items. Users review and edit findings, then export PDF, DOCX or Markdown. Guests have no persistent archive; authenticated users can explicitly save results for 30 days.

**Engineering case:** an independent Junior Fullstack technical assignment. The required core is a server-side call to a real OpenAI, Anthropic or DeepSeek model, input validation, loading and error recovery, and faithful action-item extraction. Extensions include an original UI, human-in-the-loop review, provenance, archive and export.

**Status:** functional decisions and the base stack are agreed. The Next.js foundation is locally verified. Product implementation, integration tests, OpenRouter and public deployment are pending. A previously prepared private draft is a reference, not proof of product readiness. Free public access is planned; availability and limits require verification.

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

[F1 Bootstrap — инженерный отчёт / Engineering report](docs/F1-BOOTSTRAP.md)

## Запуск / Running

```bash
npm ci
npm run dev
```

Production build:

```bash
npm run build
npm run start
```

Type checking: `npm run typecheck`.


Для запуска необходим Node.js 22.x. На этапе F1 API-ключи не требуются. Результаты проверок и сведения об окружении приведены в отчёте F1. Не требуется API-ключ для чтения документации.

Node.js 22.x is required. No API keys are needed at F1. F1 verification results and environment details are available in the bootstrap report. No API key is required to read these documents.

**Автор / Author:** Yaroslav (ExeteoS) Bogdanovich. AI-assisted engineering; implementation and validation claims will be supported by evidence.
