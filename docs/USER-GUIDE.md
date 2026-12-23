# Руководство пользователя / User guide

[Meeting Brief](https://meeting-brief-ten.vercel.app) · [Quotas / Квоты](F6-DEPLOYMENT.md)

## Русский

[Условия демо](../LICENSE.md) разрешают ручную проверку через интерфейс только на вымышленных примерах. Не подключайте к публичному API другие приложения.

Откройте приложение в браузере (предпочтительно desktop). Регистрация и собственный ключ для публичной демонстрации не нужны. Вставьте текст встречи слева и нажмите кнопку обработки. Дождитесь результата. В центре появится резюме, справа договорённости и открытые вопросы, внизу план действий: задачи, ответственные, сроки и последовательность. Раскройте подтверждающие фрагменты для сверки с оригиналом. Неуказанные сроки и ответственные не должны выдумываться; отсутствие задач обозначается явно.

Пример: «Решили выпустить продукт в пятницу. Анна и Максим подготовят дизайн к среде. Борис проверит API после завершения дизайна. Срок проверки не определён. Вопрос выбора модели остаётся открытым.» Ожидаются две задачи, решение о выпуске и открытый вопрос. Срок выпуска не является сроком проверки API.

Пример без задач: «Обсудили цветовую схему. Ни один вариант не утверждён. Предложение приобрести платный API отклонили. Новых задач не назначали. Вопрос выбора цвета остаётся открытым.» Ожидаются отказ от покупки, открытый вопрос и отсутствие задач.

Пустой ввод отклоняется. При ошибке текст сохраняется, доступен повтор. Публичный API допускает до 10 запросов за 60 секунд на IP (включая отклонённый ввод). Общая квота Groq ограничивает успешные анализы независимо от этого порога. При 429 подождите не менее 60 секунд; если исчерпана общая квота, ожидание может быть дольше. Не обновляйте страницу ради повтора: состояние не сохраняется между перезагрузками. Текст отправляется внешней AI-модели; не вводите конфиденциальные или персональные данные. Проверяйте смысл результата самостоятельно: наличие дословной цитаты не гарантирует корректную интерпретацию. Архив, экспорт, редактирование и выбор модели не реализованы. Мобильная приёмка отложена.

## English

The [demo terms](../LICENSE.md) allow manual testing through the interface with fictional examples only. Do not connect other applications to the public API.

Open the app in a browser (desktop preferred). No account or personal API key is required for the public demo. Paste a meeting transcript on the left and start analysis. Wait for the summary in the center, agreements and open questions on the right, and action plan below: tasks, assignees, deadlines and sequence. Expand supporting excerpts to compare with the source. Missing attributes must not be invented; no-task results are explicitly labeled.

Example: “We agreed to release the product on Friday. Anna and Max will prepare the design by Wednesday. Boris will check the API after the design is finished. No deadline was set for the check. Model selection remains open.” Expect two tasks, a release agreement and an open question. The release date is not the API check deadline.

No-task example: “We discussed the color scheme. No option was approved. The proposal to buy a paid API was rejected. No new tasks were assigned. Color selection remains open.” Expect rejection of the purchase, an open question and no tasks. These English examples are illustrative, not verified live English tests.

Blank input is rejected. Errors retain the transcript and allow retry. The public API allows up to 10 requests per 60 seconds per IP, including rejected inputs. Shared Groq quotas independently constrain successful analyses. For 429, wait at least 60 seconds; shared quota exhaustion may require longer. Do not refresh to retry: state is not persisted across reloads. Text is sent to an external AI model; never enter confidential or personal data. Review the meaning yourself: literal excerpts do not guarantee correct interpretation. Archive, export, editing and model selection are not implemented. Mobile acceptance is deferred.
