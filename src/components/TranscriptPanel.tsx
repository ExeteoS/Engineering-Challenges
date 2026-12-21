"use client";

// Управляемое поле ввода расшифровки встречи (MB-01).
// Текст и состояние обработки поступают через props; локально хранятся только UI-состояния формы.
import { useCallback, useRef, useState } from "react";
import type { AnalysisState } from "../types/application";

// Сообщение при невалидном вводе (пусто или только пробельные символы).
const VALIDATION_ERROR_MESSAGE = "Введите текст расшифровки встречи";
// Сообщение о готовности текста при отсутствии обработчика.
const READY_MESSAGE = "Текст готов к обработке. Модуль анализа пока не подключён";

interface TranscriptPanelProps {
  text: string;
  onChange: (nextText: string) => void;
  onAnalyze: () => void;
  onRetry: () => void;
  hasAnalyzer: boolean;
  status: AnalysisState["status"];
  errorMessage?: string;
}

export default function TranscriptPanel({
  text,
  onChange,
  onAnalyze,
  onRetry,
  hasAnalyzer,
  status,
  errorMessage,
}: TranscriptPanelProps) {
  // Локальные UI-состояния формы: ошибка валидации, управление фокусом, сообщение о готовности.
  const [hasValidationError, setHasValidationError] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isProcessing = status === "processing";

  // Обработчик ввода: синхронизирует текст через props, сбрасывает готовность.
  // При непустом вводе снимает ошибку валидации.
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      const nextText = event.target.value;
      onChange(nextText);
      setIsReady(false);
      if (nextText.trim().length > 0) {
        setHasValidationError(false);
      }
    },
    [onChange]
  );

  // Обработчик отправки формы. Валидирует через trim(), предотвращает перезагрузку.
  // При ошибке валидации — фокус на textarea. При отсутствии обработчика — не запускает обработку,
  // но устанавливает флаг готовности после валидной отправки.
  const handleSubmit = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault();

      if (text.trim().length === 0) {
        setHasValidationError(true);
        setIsReady(false);
        textareaRef.current?.focus();
        return;
      }

      setHasValidationError(false);

      if (hasAnalyzer) {
        onAnalyze();
      } else {
        // Сообщение о готовности только после валидной отправки при отсутствии обработчика.
        setIsReady(true);
      }
    },
    [text, hasAnalyzer, onAnalyze]
  );

  // Повторная попытка доступна в состоянии error.
  const handleRetryButton = useCallback(() => {
    onRetry();
  }, [onRetry]);

  const buttonLabel = isProcessing ? "Обработка встречи…" : "Обработать встречу";

  return (
    <section className="panel panel--transcript">
      <h2 className="panel__title">Расшифровка встречи</h2>
      <p className="panel__hint">
        Вставьте неструктурированный текст встречи для последующего анализа.
      </p>
      <form onSubmit={handleSubmit} className="panel__form" aria-busy={isProcessing}>
        <div className="panel__field">
          <label htmlFor="transcript-input" className="visually-hidden">
            Текст расшифровки встречи
          </label>
          <textarea
            ref={textareaRef}
            id="transcript-input"
            className={`panel__textarea${
              hasValidationError ? " panel__textarea--error" : ""
            }`}
            value={text}
            onChange={handleChange}
            placeholder="Вставьте здесь расшифровку встречи…"
            rows={12}
            disabled={isProcessing}
            aria-invalid={hasValidationError}
            aria-describedby={hasValidationError ? "transcript-error" : undefined}
          />
          {hasValidationError && (
            <p id="transcript-error" className="panel__error" role="alert">
              {VALIDATION_ERROR_MESSAGE}
            </p>
          )}
          {!hasAnalyzer && isReady && !hasValidationError && text.trim().length > 0 && (
            <p id="transcript-ready" className="panel__ready" role="status">
              {READY_MESSAGE}
            </p>
          )}
        </div>

        {isProcessing && (
          <p className="panel__ready" role="status">
            Выполняется обработка встречи
          </p>
        )}

        {status === "success" && (
          <p className="panel__ready" role="status">
            Обработка встречи завершена
          </p>
        )}

        {/* В состоянии error основная кнопка отправки не отображается. */}
        {status !== "error" && (
          <button
            type="submit"
            className="panel__button"
            disabled={isProcessing}
          >
            {buttonLabel}
          </button>
        )}

        {/* Сообщение об ошибке обработки с возможностью повторной попытки. */}
        {status === "error" && errorMessage && (
          <div className="transcript__processing-error" role="alert">
            <p className="transcript__processing-error-text">{errorMessage}</p>
            <button
              type="button"
              className="panel__button transcript__retry-button"
              onClick={handleRetryButton}
              disabled={isProcessing}
            >
              Повторить обработку
            </button>
          </div>
        )}
      </form>
    </section>
  );
}