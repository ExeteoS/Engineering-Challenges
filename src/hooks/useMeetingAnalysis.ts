// Пользовательский React Hook для управления состоянием анализа встречи.
// Не привязан к конкретной модели, провайдеру или HTTP.
// Текущий текст, AnalysisState, сброс результата при изменении текста,
// защита от параллельного запуска, повторная попытка в ошибке.
import { useCallback, useRef, useState } from "react";
import { AnalysisRateLimitError } from "../modules/analysis/analysisClient";
import type { AnalysisState, AnalyzeMeeting } from "../types/application";

// Безопасное пользовательское сообщение об ошибке обработки.
// Не выводит необработанные исключения, stack trace и технические детали.
const ERROR_MESSAGE = "Не удалось обработать встречу. Попробуйте ещё раз";

export function useMeetingAnalysis(analyzeMeeting?: AnalyzeMeeting) {
  // Единый источник текста расшифровки. Сохраняет исходное форматирование.
  const [transcript, setTranscript] = useState("");
  // Дискриминированное состояние жизненного цикла.
  const [analysisState, setAnalysisState] = useState<AnalysisState>({ status: "idle" });
  // Синхронная блокировка повторного запуска — useRef, так как одного React state
  // недостаточно для гарантии защиты до следующего рендера.
  const isRunningRef = useRef(false);

  // Обработчик изменения текста.
  // Во время processing изменение заблокировано.
  // При изменении вне processing: обновить текст, сбросить в idle, удалить результат/ошибку.
  const handleChange = useCallback(
    (nextText: string) => {
      if (isRunningRef.current) {
        return;
      }
      setTranscript(nextText);
      setAnalysisState({ status: "idle" });
    },
    []
  );

  // Запуск обработки. Перед вызовом проверяет непустой текст, отсутствие запроса и наличие обработчика.
  // При отсутствии обработчика не создаёт фиктивную ошибку, оставляет состояние idle.
  const handleAnalyze = useCallback(async () => {
    // Проверка непустого текста через trim() — только для определения наличия содержимого.
    if (transcript.trim().length === 0) {
      return;
    }

    // Защита от параллельной отправки: синхронный флаг ref.
    if (isRunningRef.current) {
      return;
    }

    // Обработчик обязателен. Без него не запускается никакая обработка.
    if (!analyzeMeeting) {
      return;
    }

    // Зафиксировать исходный текст запроса. Не модифицировать через trim() перед передачей.
    const requestText = transcript;
    isRunningRef.current = true;

    try {
      setAnalysisState({ status: "processing" });

      const result = await analyzeMeeting(requestText);

      setAnalysisState({ status: "success", result });
    } catch (error) {
      // Обрабатывает как синхронное исключение, так и отклонённый Promise.
      setAnalysisState({
        status: "error",
        message: error instanceof AnalysisRateLimitError
          ? "Достигнут лимит запросов. Попробуйте позже."
          : ERROR_MESSAGE,
      });
    } finally {
      // Гарантированно снять блокировку после завершения (успех или ошибка).
      isRunningRef.current = false;
    }
  }, [transcript, analyzeMeeting]);

  // Повторная попытка доступна только в состоянии error.
  // Переиспользует текущий текст и тот же обработчик, те же проверки и защиту.
  const handleRetry = useCallback(() => {
    if (analysisState.status !== "error") {
      return;
    }
    handleAnalyze();
  }, [analysisState.status, handleAnalyze]);

  return {
    transcript,
    analysisState,
    handleChange,
    handleAnalyze,
    handleRetry,
  };
}