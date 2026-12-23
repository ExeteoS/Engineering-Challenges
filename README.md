# Meeting Brief

**MB-001 · Engineering Challenges · Fullstack / AI integration**  
**Status / Статус:** F6 deployed and publicly tested · F7 video published.

[Русский](#русская-версия) · [English](#english-version) · [Общий каталог / Portfolio index](https://github.com/ExeteoS/Engineering-Challenges/blob/main/PORTFOLIO.md)

**[Video presentation (RU) / Видеопрезентация](https://drive.google.com/file/d/1Gg0KWabYn0Qqt_bNb89t4NtBbM8cfkkc/view)**

**[Live demo / Рабочее приложение](https://meeting-brief-ten.vercel.app)** · [User guide / Руководство](docs/USER-GUIDE.md) · [Deployment / Развёртывание](docs/F6-DEPLOYMENT.md)

**[Лицензия и условия демо / License and demo terms](LICENSE.md)** · MB-001

Разрешены просмотр, локальный запуск и оценка на вымышленных данных.
Для внедрения, перепубликации и коммерческого использования нужно письменное разрешение автора.

Review, local execution and evaluation with fictional data are permitted.
Operational use, republication and commercial use require the author's written permission.

## Русская версия

Meeting Brief преобразует расшифровку встречи в резюме,
договорённости, открытые вопросы и план действий.

**Статус:** интерфейс подключён к Groq/GPT-OSS 120B через серверный API. Локальная сквозная приёмка F5 завершена; публичный деплой (F6) проверен.

**Инженерный кейс:** тестовое задание для Junior Fullstack.
Требуется реальная фронтирная модель OpenAI, Anthropic или DeepSeek.

**MVP:** анализ без регистрации, серверная интеграция подходящей
модели GPT-OSS 120B через Groq; бесплатная квота аккаунта подтверждена на 2026-12-22,
валидация, обработка ошибок, публичный деплой и видео с камерой.

**Post-MVP:** редактирование, экспорт, авторизация, архив,
политика хранения, BYOK и локализация интерфейса.

Проект демонстрирует расширяемую архитектуру, разделение
ответственности и проверяемую AI-assisted разработку.

## English version

Meeting Brief transforms a meeting transcript into a summary,
agreements, open questions and an action plan.

**Status:** the UI uses the Groq/GPT-OSS 120B backend. Local end-to-end acceptance F5 is complete; public deployment (F6) verified.

**Engineering case:** a Junior Fullstack technical assignment.
A real frontier OpenAI, Anthropic or DeepSeek model is required.

**MVP:** analysis without registration, server-side integration
of GPT-OSS 120B via Groq; the account's free quota was confirmed on 2026-12-22,
validation, error recovery, public deployment and camera-on video.

**Post-MVP:** editing, export, authentication, archive,
retention, BYOK and interface localization.

The project demonstrates extensible architecture, separation
of responsibilities and verifiable AI-assisted development.

**F4:** [implementation `6b681ba`](https://github.com/ExeteoS/Engineering-Challenges/commit/6b681ba786d8fcab8920a56f3c2a35de9c6fe407). OpenRouter authorization was blocked; the owner approved Groq as an alternative. GPT-OSS is an OpenAI model, but frontier-model compliance is not established.

Авторизация OpenRouter заблокирована; владелец согласовал Groq. GPT-OSS относится к OpenAI, но соответствие требованию фронтирной модели не подтверждено.

**F5:** [implementation `12d8a12`](https://github.com/ExeteoS/Engineering-Challenges/commit/12d8a12c400933041c8f462b03e3287510d6237e). Desktop live analysis, empty input, no-task result, evidence display and offline/retry recovery verified locally. Deadline wording and dependency extraction may vary; mobile acceptance is Post-MVP. Public quota protection remained pending at F5.

Локально проверены desktop, реальный анализ, пустой ввод, отсутствие задач, цитаты и восстановление после сетевой ошибки. Формулировки сроков и зависимости могут извлекаться нестабильно; мобильная приёмка отложена. На F5 защита публичной квоты ещё не была реализована.

**F6.1–F6.2:** [API protection `a48d705`](https://github.com/ExeteoS/Engineering-Challenges/commit/a48d705f92fc419ae01bc5a2418350f64782fefd). Groq Free and Vercel Hobby account plans confirmed; 16/16 local functional checks, production build and simulated 429 UI acceptance passed. Public deployment and WAF subsequently verified at F6.

Groq Free и Vercel Hobby подтверждены в кабинетах владельца; 16/16 локальных проверок, production build и UI с имитацией 429 пройдены. Публичный деплой и WAF впоследствии проверены на F6. См. [F6 deployment notes](docs/F6-DEPLOYMENT.md).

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
cp -n .env.example .env.local
# Set GROQ_API_KEY in .env.local using your editor.
npm run dev -- --hostname 127.0.0.1
```

Production build:

```bash
npm run build
npm run start
```

Type checking: `npm run typecheck`.


Для запуска необходим Node.js 22.x. Для анализа через интерфейс необходим собственный Groq API-ключ. Не публикуйте .env.local. Текст отправляется внешнему провайдеру. Результаты проверок и сведения об окружении приведены в отчёте F1. Не требуется API-ключ для чтения документации.

Node.js 22.x is required. Live analysis through the UI requires your own Groq API key. Never publish .env.local. Transcripts are sent to an external provider. F1 verification results and environment details are available in the bootstrap report. No API key is required to read these documents.

**Автор / Author:** Yaroslav (ExeteoS) Bogdanovich. AI-assisted engineering; implementation and validation claims will be supported by evidence.


## F6 — Фактическое состояние / Actual status (2026-12-22)

Публичный MVP: https://meeting-brief-ten.vercel.app. Деплой c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. 22.12.2026: HTTP 200, три 400 и два 429; два live-сценария и восстановление после 429 пройдены. Облачное раскрытие цитат не проверено; мобильная приёмка отложена. Видео F7 опубликовано.

Public MVP: https://meeting-brief-ten.vercel.app. Deployment c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. On 2026-12-22: HTTP 200, three 400 and two 429 responses; two live scenarios and recovery after 429 passed. Cloud excerpt expansion not verified; mobile acceptance deferred. F7 video published.

[Deployment and quotas](docs/F6-DEPLOYMENT.md) · [User guide](docs/USER-GUIDE.md)
