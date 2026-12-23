# F6 — Deployment / Развёртывание

**MB-001 · 2026-12-22 · VERIFIED**

## Русский

Публичный MVP: https://meeting-brief-ten.vercel.app. Деплой c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. 22.12.2026: HTTP 200, три 400 и два 429; два live-сценария и восстановление после 429 пройдены. Облачное раскрытие цитат не проверено; мобильная приёмка отложена. Видео F7 ожидается.

### Квоты и ограничения

Groq Free ($0), Vercel Hobby (личное некоммерческое использование). Для openai/gpt-oss-120b в кабинете владельца подтверждены 10 RPM, 100 RPD, 8 000 TPM, 200 000 TPD. Квоты общие для организации, могут изменяться; проверяйте собственный аккаунт. WAF: 10 POST /api/analyze за 60 секунд на IP, fixed window, 429. Порог увеличен с 3 до 10 и проверен 2026-12-23. 10 запросов на IP не гарантируют 10 успешных анализов: общие квоты Groq действуют независимо. Не защищает общую квоту от распределённых запросов. Текст до 20 000 единиц UTF-16, HTTP-тело до 128 КиБ, результат до 40 000 единиц UTF-16, таймаут провайдера 30 с, бюджет генерации 4096 токенов. Длинный текст может превысить токенную квоту раньше лимита символов. Нет автоматических повторов и платного fallback.

### Проверка нового порога (2026-12-23)

Владелец изменил действующее правило WAF через Vercel Dashboard и выполнил цикл из 12 POST-запросов с пустым `transcript`:

```bash
for i in {1..12}; do
    printf 'Request %02d: ' "$i"
    curl -sS -o /dev/null -w 'HTTP %{http_code}\n' \
        -X POST https://meeting-brief-ten.vercel.app/api/analyze \
        -H 'Content-Type: application/json' \
        -d '{"transcript":""}'
done
```

Фактический результат: запросы 01–10 — HTTP 400, 11–12 — HTTP 429. PASS. Пустой ввод отклоняется до обращения к модели; реальная квота Groq не исчерпывалась и повторно не измерялась. Код приложения не изменялся.

### Самостоятельный запуск

Установите Git и Node.js 22.x. Получите собственный ключ в [Groq Console](https://console.groq.com/).

```bash
git clone --branch project/meeting-brief https://github.com/ExeteoS/Engineering-Challenges.git
cd Engineering-Challenges
npm ci
cp -n .env.example .env.local
# Set GROQ_API_KEY and GROQ_MODEL in your editor
npm run typecheck
npm run build
npm run start -- --hostname 127.0.0.1
```

Откройте http://127.0.0.1:3000. В .env.local задайте GROQ_API_KEY и GROQ_MODEL=openai/gpt-oss-120b. Не публикуйте ключ, не вводите конфиденциальные данные.

### Vercel

Для собственного деплоя используйте свой репозиторий и аккаунт. Проверенный маршрут CLI 69.7.0: авторизоваться, выполнить vercel link (создать проект с именем в нижнем регистре, автоматическое подключение Git пока отклонить), vercel git connect, затем vercel project update <project> --git-branch project/meeting-brief --node-version 22.x. Используйте npx --yes vercel@69.7.0 вместо vercel; при необходимости укажите --scope своего workspace. Проверить project inspect: Next.js, root ., Node 22.x, нужная ветка. До добавления ключа создать и применить WAF: Request Path Equals /api/analyze AND Method Equals POST, Fixed Window 60 seconds, 10 requests, IP Address, Too Many Requests (429). Добавить GROQ_API_KEY как Secret и GROQ_MODEL как Config только для Production. В Deployments создать деплой из production-ветки, дождаться Ready. Не загружать локальные секреты и .kilo/. Проверить HTTP 200 главной страницы, 12 пустых POST в одном свежем окне (10 ответов 400, затем 2 ответа 429) и после окна один live-сценарий. См. TEST-PLAN. Git-публикация может запускать сборку автоматически.

## English

Public MVP: https://meeting-brief-ten.vercel.app. Deployment c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. On 2026-12-22: HTTP 200, three 400 and two 429 responses; two live scenarios and recovery after 429 passed. Cloud excerpt expansion not verified; mobile acceptance deferred. F7 video pending.

### Quotas and limits

Groq Free ($0), Vercel Hobby (personal non-commercial use). Owner dashboard confirmed 10 RPM, 100 RPD, 8,000 TPM, 200,000 TPD for openai/gpt-oss-120b. Organization-wide quotas may change; check your own account. WAF: 10 POST /api/analyze requests per 60 seconds per IP, fixed window, 429. Threshold increased from 3 to 10 and verified on 2026-12-23. Ten requests per IP do not guarantee ten successful analyses: shared Groq quotas apply independently. Not a global quota guard. Transcript 20,000 UTF-16 units, HTTP body 128 KiB, result 40,000 UTF-16 units, provider timeout 30 s, generation budget 4096 tokens. Token quota may be reached before character limit. No automatic retries or paid fallback.

### Updated threshold verification (2026-12-23)

The owner changed the existing WAF rule in Vercel Dashboard and ran the 12-request curl loop shown above. Observed: requests 01–10 returned HTTP 400, requests 11–12 returned HTTP 429. PASS. Blank input is rejected before the model call; actual Groq quota was neither exhausted nor remeasured. Application code was unchanged.

### Local setup

Install Git and Node.js 22.x; obtain your own key from [Groq Console](https://console.groq.com/). Run the shell commands above, setting GROQ_API_KEY and GROQ_MODEL=openai/gpt-oss-120b in .env.local before building. Open http://127.0.0.1:3000. Never publish keys or enter confidential data.

### Vercel

Use your own repository and account. Verified CLI 69.7.0 workflow: sign in, run vercel link (create lowercase project name, decline automatic Git connection initially), vercel git connect, then vercel project update <project> --git-branch project/meeting-brief --node-version 22.x. Substitute npx --yes vercel@69.7.0 for vercel; specify your workspace with --scope if needed. Inspect project: Next.js, root ., Node 22.x, correct branch. Before adding credentials, create and apply WAF rule: Request Path Equals /api/analyze AND Method Equals POST, Fixed Window 60 seconds, 10 requests, IP Address, Too Many Requests (429). Add GROQ_API_KEY as Secret and GROQ_MODEL as Config, Production only. Create deployment from production branch in Deployments and wait for Ready. Do not upload local secrets or .kilo/. Verify homepage 200, 12 empty POST requests within one fresh window (10 responses 400, then 2 responses 429), and one live scenario after the window. See TEST-PLAN. Git publication may trigger builds automatically.
