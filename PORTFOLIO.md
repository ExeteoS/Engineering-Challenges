# Каталог инженерных кейсов / Engineering case index

[Главная / Home](README.md) · [Русский](README.ru.md) · [English](README.en.md)

## MB-001 — Meeting Brief

| Параметр / Field | Значение / Value |
| --- | --- |
| Branch / Ветка | [project/meeting-brief](https://github.com/ExeteoS/Engineering-Challenges/tree/project/meeting-brief) |
| Focus / Направление | Fullstack · AI integration · structured outputs · API validation and protection |
| Status / Статус | F6 DEPLOYED & VERIFIED — публичный MVP / public MVP; F7 video published / видео опубликовано |
| Source / Код | Next.js · React · TypeScript · Groq GPT-OSS 120B · Vercel Hobby |
| Tests / Проверки | Production build and typecheck PASS; F6.2: 16/16 local protection checks; F6.5: 6/6 public HTTP checks, two live scenarios and retry recovery |
| Public demo / Демо | [Meeting Brief](https://meeting-brief-ten.vercel.app) |
| Video / Видео | [Watch / Смотреть (RU)](https://drive.google.com/file/d/1Gg0KWabYn0Qqt_bNb89t4NtBbM8cfkkc/view) |

### Реализация / Implementation

RU: Резюме, договорённости, открытые вопросы, план задач, подтверждающие цитаты. Серверный ключ, ограничение HTTP-тела, валидация результата, обработка 429 и WAF 3 POST-запроса за 60 секунд на IP. Groq Free: 10 RPM, 100 RPD, 8K TPM, 200K TPD по кабинету владельца на 22.12.2026; общая квота не гарантирована при распределённой нагрузке. Авторизация, архив, экспорт и мобильная приёмка Post-MVP. Извлечение сроков и порядка частично нестабильно. Соответствие критерию frontier-модели отдельно не подтверждено.

EN: Summary, agreements, open questions, action plan and supporting excerpts. Server-side key, HTTP body cap, result validation, 429 handling and WAF at 3 POST requests per 60 seconds per IP. Groq Free: 10 RPM, 100 RPD, 8K TPM, 200K TPD per owner dashboard on 2026-12-22; distributed traffic can exhaust shared quota. Authentication, archive, export and mobile acceptance are Post-MVP. Deadline and sequence extraction varies. Frontier-model criterion not independently confirmed.

### Материалы / Materials

- [User guide / Руководство](https://github.com/ExeteoS/Engineering-Challenges/blob/66f24f7e83e73ce47f67dc9a2d4a853b8dd25130/docs/USER-GUIDE.md)
- [Deployment and quotas / Деплой и квоты](https://github.com/ExeteoS/Engineering-Challenges/blob/66f24f7e83e73ce47f67dc9a2d4a853b8dd25130/docs/F6-DEPLOYMENT.md)
- [F6 documentation checkpoint](https://github.com/ExeteoS/Engineering-Challenges/commit/70a016205735d93e1ab99283ab2ae92ce6ef3ad7)
- [Public acceptance source baseline](https://github.com/ExeteoS/Engineering-Challenges/commit/c506b3165465383c6ca157ebe3e5d11e27e8965e)

- [Project README](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/README.md)
- [Product specification](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/PRODUCT-SPEC.md)
- [Architecture](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/ARCHITECTURE.md)
- [Data contract](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/DATA-CONTRACT.md)
- [Design system](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/DESIGN-SYSTEM.md)
- [Roadmap](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/ROADMAP.md)
- [Test plan](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/TEST-PLAN.md)
- [Agent instructions](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/AGENTS.md)

- [F1 Bootstrap — engineering evidence / инженерный отчёт](https://github.com/ExeteoS/Engineering-Challenges/blob/91487810b17f433d0a1d707c813ae00b4014c266/docs/F1-BOOTSTRAP.md)
- [F1 commit — 9148781](https://github.com/ExeteoS/Engineering-Challenges/commit/91487810b17f433d0a1d707c813ae00b4014c266)

### Evidence policy / Политика доказательств

RU: Портфолио отражает фактическую стадию каждого проекта. Планируемая функция, черновик, локально проверенная функция и публично доступная реализация — разные статусы. Доказательства включают коммит, команды, результаты проверок, наблюдаемое поведение и известные ограничения. До наличия подтверждения заявлять только согласованные планы или отдельно помеченные наблюдения.

EN: Portfolio entries reflect the actual project stage. A planned capability, draft, locally verified implementation and public deployment are distinct statuses. Evidence includes a commit, commands, observed checks, behavior and limitations. Before verification, describe only agreed plans or explicitly labeled observations.
