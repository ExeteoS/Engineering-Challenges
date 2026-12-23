# Engineering-Challenges — engineering portfolio

[Home](README.md) · [Русская версия](README.ru.md) · [Case index](PORTFOLIO.md)

Author: **Yaroslav (ExeteoS) Bogdanovich**.

This repository presents practical engineering assignments and independent digital products. Its purpose is to demonstrate system design, full-stack development, AI integration, agent task management, testing and technical communication.

Each case is a separate branch with local rules, documentation, source code, setup instructions and actual evidence as it becomes available. Not all cases are complete; limitations are explicitly identified. The focus is human-directed AI-assisted development and independent verification, not a claim that the author manually wrote every line.

## First case

[Meeting Brief — MB-001](https://github.com/ExeteoS/Engineering-Challenges/tree/project/meeting-brief) transforms meeting transcripts into structured briefs and action items. The MVP is deployed and publicly verified (F6, 2026-12-22). Next.js, React, TypeScript, server API and Groq GPT-OSS 120B. Implemented summaries, agreements, open questions, tasks with assignees and deadlines, supporting excerpts, validation and error recovery. Production build, 16 local API protection checks, public HTTP 200/400/429 and two live scenarios verified. [F7 video presentation (Russian)](https://drive.google.com/file/d/1Gg0KWabYn0Qqt_bNb89t4NtBbM8cfkkc/view) published. Archive, export, authentication and mobile acceptance deferred; deadline and sequence extraction accuracy is not guaranteed.

[Product specification](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/PRODUCT-SPEC.md) · [Architecture](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/ARCHITECTURE.md) · [Test plan](https://github.com/ExeteoS/Engineering-Challenges/blob/project/meeting-brief/docs/TEST-PLAN.md) · [F1 evidence](https://github.com/ExeteoS/Engineering-Challenges/blob/91487810b17f433d0a1d707c813ae00b4014c266/docs/F1-BOOTSTRAP.md) · [F1 commit](https://github.com/ExeteoS/Engineering-Challenges/commit/91487810b17f433d0a1d707c813ae00b4014c266)

[Live demo](https://meeting-brief-ten.vercel.app) · [User guide](https://github.com/ExeteoS/Engineering-Challenges/blob/66f24f7e83e73ce47f67dc9a2d4a853b8dd25130/docs/USER-GUIDE.md) · [Deployment and quotas](https://github.com/ExeteoS/Engineering-Challenges/blob/66f24f7e83e73ce47f67dc9a2d4a853b8dd25130/docs/F6-DEPLOYMENT.md)

## Navigation

`main` is the portfolio index. `project/<slug>` is an individual engineering case. Russian is the canonical documentation version, and English is synchronized in the same change. Any translation lag is explicitly marked.
