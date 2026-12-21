"use client";

// Поле ввода расшифровки встречи с локальной валидацией (MB-01).
// Компонент клиентский: требуется состояние ввода и управление фокусом.
import { useCallback, useRef, useState } from "react";

// Сообщение, показываемое при невалидном вводе (пусто или только пробельные символы).
const ERROR_MESSAGE = "Введите текст расшифровки встречи";
// Сообщение, показываемое после успешной валидации при отправке формы.
const READY_MESSAGE = "Текст готов к обработке. Модуль анализа пока не подключён";

export default function TranscriptPanel() {
  // Текст, введённый пользователем. Сохраняет исходное форматирование и переносы строк.
  const [text, setText] = useState("");
  // Признак невалидного ввода на момент последней попытки отправки.
  const [hasError, setHasError] = useState(false);
  // Признак того, что валидный текст был отправлен и показано сообщение о готовности.
  const [isReady, setIsReady] = useState(false);
  // Ссылка на textarea для программного управления фокусом при ошибке.
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Обработчик ввода: синхронизирует состояние с textarea.
  // При любом изменении сбрасывает сообщение о готовности до следующей валидации.
  // Если введён непустой текст, ошибка валидации снимается.
  const handleChange = useCallback((event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const nextText = event.target.value;

    setText(nextText);
    setIsReady(false);

    if (nextText.trim().length > 0) {
      setHasError(false);
    }
  }, []);

  // Обработчик отправки формы. Валидирует ввод через trim(), не допуская перезагрузки страницы.
  const handleSubmit = useCallback((event: React.FormEvent) => {
    event.preventDefault();

    // trim() используется только для определения наличия не-пробельного содержимого.
    // Исходный текст с форматированием не модифицируется.
    const isEmptyOrWhitespace = text.trim().length === 0;

    if (isEmptyOrWhitespace) {
      setHasError(true);
      setIsReady(false);
      // Перевести фокус на поле ввода для удобства исправления.
      textareaRef.current?.focus();
      return;
    }

    setHasError(false);
    setIsReady(true);
    // Сетевых запросов и вызова LLM на этом этапе не выполняется.
  }, [text]);

  return (
    <section className="panel panel--transcript">
      <h2 className="panel__title">Расшифровка встречи</h2>
      <p className="panel__hint">
        Вставьте неструктурированный текст встречи для последующего анализа.
      </p>
      <form onSubmit={handleSubmit} className="panel__form">
        <div className="panel__field">
          <label htmlFor="transcript-input" className="visually-hidden">
            Текст расшифровки встречи
          </label>
          <textarea
            ref={textareaRef}
            id="transcript-input"
            className={`panel__textarea${hasError ? " panel__textarea--error" : ""}`}
            value={text}
            onChange={handleChange}
            placeholder="Вставьте здесь расшифровку встречи…"
            rows={12}
            aria-invalid={hasError}
            aria-describedby={hasError ? "transcript-error" : undefined}
          />
          {hasError && (
            <p id="transcript-error" className="panel__error" role="alert">
              {ERROR_MESSAGE}
            </p>
          )}
          {isReady && !hasError && (
            <p id="transcript-ready" className="panel__ready" role="status">
              {READY_MESSAGE}
            </p>
          )}
        </div>
        <button
          type="submit"
          className="panel__button"
        >
          Обработать встречу
        </button>
      </form>
    </section>
  );
}