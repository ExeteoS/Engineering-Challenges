# Визуальная система / Design system

**MB-001 · Revision 0.7 · 2026-12-22**
**RU** — каноническая версия / **EN** — synchronized translation.  
[Русская версия](#русская-версия) · [English version](#english-version) · [Project README](../README.md)

## Русская версия

**Границы MVP (Revision 0.7):** сохранить текущую
компоновку, состояния ввода, обработки, результата и ошибки.
Настройки модели, вход, ЛК, редактирование, сохранение
и экспорт отложены. Неактивные элементы и Mock-панель
исключены из основной страницы на F5.
Ниже сохранена перспективная визуальная спецификация.
Мобильная адаптация и приёмка, расширенный аудит доступности — Post-MVP. Существующие адаптивные стили сохранены.

F5: реальный клиент подключён, недоступные настройки/вход/экспорт убраны, предупреждение об отправке текста внешней модели отображается. Desktop принят по скриншотам. Архив и экспорт не обещаются.

### Согласованное направление

Тёмно-графитовые блоки с мягкими янтарно-неоновыми акцентами; контраст и читаемость выше декоративных эффектов. Интерфейс ориентирован на продукт, не на типовую форму. Коротко описать назначение и механизм отправки текста на обработку. Название — Meeting Brief.

### Компоновка

```text
Header: Meeting Brief | модель / настройки | вход / ЛК
Краткое объяснение продукта
+-----------------+-----------------+-----------------+
| Расшифровка     | Резюме          | Договорённости  |
| Ввод + запуск   | Структурирован. | Открытые вопросы|
+-----------------+-----------------+-----------------+
| План действий: задача | ответственные | срок | порядок |
+----------------------------------------------------------+
| Редактирование | Сохранить (только ЛК) | PDF DOCX Markdown|
+----------------------------------------------------------+
```

Результат виден только после обработки или в явно отмеченном примере. Нижний блок задач не имитирует порядок, когда порядок не определён. Внутри задач/договорённостей — раскрываемые подтверждающие фрагменты.

### Системные состояния

- Empty input: уведомление рядом с полем, фокус; не отправлять запрос.
- Processing: индикатор, блокировка повторной отправки; понятный статус.
- Success: раздельные разделы, ручная корректировка, экспорт.
- No tasks: явно сообщить об отсутствии задач.
- Error: доступное сообщение и повтор; введённый текст не теряется. F6.2: при 429 отображается «Достигнут лимит запросов. Попробуйте позже.»
- Unsaved: предложить явное сохранение только авторизованным.
- Archived: дата истечения, продление, экспорт, удаление.
- Guest: архив недоступен; пояснение возможностей гостя.
- Edited: визуальная отметка пользовательской правки; цитата не становится доказательством нового текста.

### Детали для проверки

Палитра-кандидат (не финальное утверждение): фон #17191D, поверхности #22252B, границы #383A40, акцент #E5B65C, основной текст #F1F1F3, вторичный #A1A1AA. Акцент использовать для действий и состояния; ошибки отличать текстом и иконкой. Предлагается адаптивное расположение колонок в одну колонку на узком экране; клавиатурная навигация, фокус, читаемые шрифты. Проверить реальный контраст и поведение длинного текста до приёмки.

Не публиковать макеты как функциональный продукт. Скриншоты настоящей реализации и демонстрацию добавить после проверки.

---

## English version

**MVP scope (Revision 0.7):** retain the current layout,
input, processing, result and error states.
Model settings, sign-in, account, editing, saving
and export are deferred. Unavailable controls
and the mock panel were removed from the main page at F5.
The future visual specification is retained below.
Mobile adaptation and acceptance and extended accessibility audit are Post-MVP. Existing responsive styles are retained.

F5: live client connected, unavailable settings/sign-in/export removed, external model processing notice displayed. Desktop accepted from screenshots. Archive and export are not promised.

### Agreed direction

Dark graphite blocks with soft amber/neon accents; prioritize contrast and readability over decoration. A product workspace rather than a generic generated form. Briefly explain what the app does and how text is processed. Product name: Meeting Brief.

### Layout

```text
Header: Meeting Brief | model/settings | sign-in/account
Concise product explanation
+-----------------+-----------------+-----------------+
| Transcript      | Summary         | Agreements      |
| Input + analyze | Structured      | Open questions  |
+-----------------+-----------------+-----------------+
| Action plan: task | assignees | deadline | sequence |
+------------------------------------------------------+
| Edit | Save (account only) | PDF DOCX Markdown       |
+------------------------------------------------------+
```

Results appear after processing or in an explicitly labeled example. The task area must not imply a sequence where none was agreed. Tasks/agreements expose supporting excerpts.

### System states

- Empty input: inline notice, focus; no request.
- Processing: indicator, suppress duplicate submit; clear status.
- Success: separate sections, human edits, export.
- No tasks: explicit absence message.
- Error: accessible notice and retry; retain input. F6.2: HTTP 429 displays a dedicated rate-limit notice.
- Unsaved: offer explicit save only to authenticated users.
- Archived: expiry date, extension, export, delete.
- Guest: no archive; explain guest capabilities.
- Edited: mark human edits; the old quote does not prove new wording.

### Details to verify

Candidate palette (not final approval): background #17191D, surfaces #22252B, borders #383A40, accent #E5B65C, text #F1F1F3, secondary #A1A1AA. Apply accent to actions and status; distinguish errors by text and icon. Proposed responsive single-column layout on narrow screens, keyboard navigation, focus and readable fonts. Verify actual contrast and long-content behavior before acceptance.

Do not present mockups as functional products. Add screenshots of implementation and a demo after verification.


## F6 — Фактическое состояние / Actual status (2026-12-22)

Публичный MVP: https://meeting-brief-ten.vercel.app. Деплой c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. 22.12.2026: HTTP 200, три 400 и два 429; два live-сценария и восстановление после 429 пройдены. Облачное раскрытие цитат не проверено; мобильная приёмка отложена. Видео F7 ожидается.

Public MVP: https://meeting-brief-ten.vercel.app. Deployment c506b31, Vercel Hobby, Node.js 22.x, production branch project/meeting-brief. On 2026-12-22: HTTP 200, three 400 and two 429 responses; two live scenarios and recovery after 429 passed. Cloud excerpt expansion not verified; mobile acceptance deferred. F7 video pending.

[Deployment and quotas](F6-DEPLOYMENT.md) · [User guide](USER-GUIDE.md)
