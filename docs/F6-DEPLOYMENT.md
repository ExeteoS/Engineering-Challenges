# F6 — Deployment / Развёртывание

**MB-001 · 2026-12-22 · Local protection published; deployment pending**

## Русский

В кабинетах владельца подтверждены Groq Free ($0) и Vercel Hobby. Лимиты организации Groq для `openai/gpt-oss-120b`: 10 RPM, 100 RPD, 8 000 TPM, 200 000 TPD. Это снимок на указанную дату, не гарантия будущих лимитов; ограничения проекта могут отличаться. Проверяйте собственный аккаунт. Hobby предназначен для личного некоммерческого использования.

Для локального запуска: Node.js 22.x, `npm ci`, скопировать `.env.example` в `.env.local`, указать собственный `GROQ_API_KEY` и `GROQ_MODEL=openai/gpt-oss-120b`, выполнить `npm run build` и `npm run start`. Не публиковать ключ. [Groq Console](https://console.groq.com/).

План Vercel: импортировать `ExeteoS/Engineering-Challenges`, production branch `project/meeting-brief` (не main), Next.js, root `.`, Node 22.x. До добавления рабочего ключа настроить и проверить доступность WAF для `/api/analyze`: 3 запроса/мин на IP. Затем задать серверные переменные GROQ_API_KEY и GROQ_MODEL и выполнить деплой. Публичная ссылка и фактическая конфигурация пока отсутствуют.

Локальная защита: 128 КиБ HTTP-тела, 20 000 единиц UTF-16 текста, таймаут провайдера 30 с, HTTP 429, без автоматических повторов и платного fallback. WAF не гарантирует сохранение общей суточной квоты при распределённых запросах. Не вводить конфиденциальные данные. См. TEST-PLAN для доказательств.

## English

Owner dashboards confirmed Groq Free ($0) and Vercel Hobby. Groq organization limits for `openai/gpt-oss-120b`: 10 RPM, 100 RPD, 8,000 TPM, 200,000 TPD. Snapshot as of the stated date, not a guarantee of future limits; project limits may differ. Check your own account. Hobby is intended for personal non-commercial use.

Local setup: Node.js 22.x, `npm ci`, copy `.env.example` to `.env.local`, set your own `GROQ_API_KEY` and `GROQ_MODEL=openai/gpt-oss-120b`, run `npm run build` and `npm run start`. Never publish the key. [Groq Console](https://console.groq.com/).

Vercel plan: import `ExeteoS/Engineering-Challenges`, production branch `project/meeting-brief` (not main), Next.js, root `.`, Node 22.x. Before adding a working key, verify availability and configure WAF for `/api/analyze`: 3 requests/minute per IP. Then set server environment variables GROQ_API_KEY and GROQ_MODEL and deploy. Public URL and actual configuration are pending.

Local protection: 128 KiB HTTP body, 20,000 UTF-16 transcript units, 30 s provider timeout, HTTP 429, no automatic retries or paid fallback. WAF cannot guarantee preservation of the shared daily quota against distributed requests. Do not enter confidential data. See TEST-PLAN for evidence.
