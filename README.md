# Meeting Brief

**MB-001 · Engineering Challenges · Fullstack / AI integration**  
**Status / Статус:** F2.1–F2.8 published · Mock UI verified · Backend pending.

[Русский](#русская-версия) · [English](#english-version) · [Общий каталог / Portfolio index](https://github.com/ExeteoS/Engineering-Challenges/blob/main/PORTFOLIO.md)

## Русская версия

Meeting Brief преобразует расшифровку встречи в резюме,
договорённости, открытые вопросы и план действий.

**Статус:** интерфейс реализован и проверен локально на
детерминированных тестовых данных. Реальная LLM, серверный API
и публичное развёртывание ещё не реализованы.

**Инженерный кейс:** тестовое задание для Junior Fullstack.
Требуется реальная фронтирная модель OpenAI, Anthropic или DeepSeek.

**MVP:** анализ без регистрации, серверная интеграция подходящей
бесплатной DeepSeek через OpenRouter при подтверждении доступности,
валидация, обработка ошибок, публичный деплой и видео с камерой.

**Post-MVP:** редактирование, экспорт, авторизация, архив,
политика хранения, BYOK и локализация интерфейса.

Проект демонстрирует расширяемую архитектуру, разделение
ответственности и проверяемую AI-assisted разработку.

## English version

Meeting Brief transforms a meeting transcript into a summary,
agreements, open questions and an action plan.

**Status:** the UI is implemented and locally verified with
deterministic test data. Live LLM integration, server API
and public deployment remain pending.

**Engineering case:** a Junior Fullstack technical assignment.
A real frontier OpenAI, Anthropic or DeepSeek model is required.

**MVP:** analysis without registration, server-side integration
of an appropriate free DeepSeek via OpenRouter, subject to availability,
validation, error recovery, public deployment and camera-on video.

**Post-MVP:** editing, export, authentication, archive,
retention, BYOK and interface localization.

The project demonstrates extensible architecture, separation
of responsibilities and verifiable AI-assisted development.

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


Для запуска необходим Node.js 22.x. Для текущего Mock-режима API-ключи не требуются. Результаты проверок и сведения об окружении приведены в отчёте F1. Не требуется API-ключ для чтения документации.

Node.js 22.x is required. No API keys are needed for the current mock mode. F1 verification results and environment details are available in the bootstrap report. No API key is required to read these documents.

**Автор / Author:** Yaroslav (ExeteoS) Bogdanovich. AI-assisted engineering; implementation and validation claims will be supported by evidence.
