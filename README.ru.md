# Engineering-Challenges — инженерное портфолио

[Главная](README.md) · [English](README.en.md) · [Каталог кейсов](PORTFOLIO.md)

Автор: **Yaroslav (ExeteoS) Bogdanovich**.

Репозиторий представляет практические инженерные задания и самостоятельные цифровые продукты. Цель: продемонстрировать проектирование, Fullstack-разработку, AI-интеграции, управление задачами AI-исполнителей, тестирование и техническую коммуникацию.

Каждый кейс — самостоятельная ветка с локальными правилами, документацией, исходным кодом, инструкцией запуска и фактическими доказательствами. Не все кейсы завершены; ограничения обозначаются явно. Основное направление — AI-assisted development с человеческим управлением требованиями и независимой проверкой, а не утверждение о ручном написании всего кода.

## Первый кейс

[Meeting Brief — MB-001](https://github.com/ExeteoS/Engineering-Challenges/tree/project/meeting-brief) — преобразование расшифровок встреч в структурированные протоколы и задачи. MVP развёрнут и проверен публично (F6, 22.12.2026). Next.js, React, TypeScript, серверный API и Groq GPT-OSS 120B. Реализованы резюме, договорённости, открытые вопросы, задачи с ответственными и сроками, подтверждающие цитаты, валидация и восстановление после ошибок. Проверены production build, 16 локальных проверок защиты API, публичные HTTP 200/400/429 и два live-сценария. [Видеопрезентация F7](https://drive.google.com/file/d/1Gg0KWabYn0Qqt_bNb89t4NtBbM8cfkkc/view) опубликована. Архив, экспорт, авторизация и мобильная приёмка отложены; точность извлечения сроков и порядка не гарантируется.

[Продуктовая спецификация](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/PRODUCT-SPEC.md) · [Архитектура](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/ARCHITECTURE.md) · [План проверок](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/TEST-PLAN.md) · [Отчёт F1](https://github.com/ExeteoS/Engineering-Challenges/blob/91487810b17f433d0a1d707c813ae00b4014c266/docs/F1-BOOTSTRAP.md) · [Коммит F1](https://github.com/ExeteoS/Engineering-Challenges/commit/91487810b17f433d0a1d707c813ae00b4014c266)

[Рабочее приложение](https://meeting-brief-ten.vercel.app) · [Руководство](https://github.com/ExeteoS/Engineering-Challenges/blob/66f24f7e83e73ce47f67dc9a2d4a853b8dd25130/docs/USER-GUIDE.md) · [Развёртывание и квоты](https://github.com/ExeteoS/Engineering-Challenges/blob/66f24f7e83e73ce47f67dc9a2d4a853b8dd25130/docs/F6-DEPLOYMENT.md)

## Навигация

`main` — каталог портфолио. `project/<slug>` — отдельный инженерный кейс. Русская версия документации каноническая, английская синхронизируется в том же изменении. Если перевод отстаёт, статус указывается явно.
