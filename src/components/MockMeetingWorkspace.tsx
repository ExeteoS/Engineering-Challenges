// Клиентский компонент демонстрационного мок-режима (F2.7).
// Создаёт и хранит экземпляр MockAnalyzer, передаёт его в MeetingWorkspace.
// Не переносит тестовую логику в useMeetingAnalysis, не выдаёт mock за LLM-интеграцию.
"use client";

import { useCallback, useMemo, useState } from "react";
import type { AnalyzeMeeting } from "../types/application";
import MeetingWorkspace from "./MeetingWorkspace";
import { MockAnalyzer } from "../modules/analysis/mockAnalyzer";
import type { MockAnalyzerMode } from "../modules/analysis/mockAnalyzer";
import {
  FIXTURE_A_TRANSCRIPT,
  FIXTURE_B_TRANSCRIPT,
} from "../modules/analysis/mockFixtures";

const DEMO_BANNER =
  "Демонстрационный режим. Используются подготовленные тестовые данные. AI-модель не подключена";

const MODE_LABELS: Record<MockAnalyzerMode, string> = {
  success: "Успешная обработка",
  "async-error-once": "Ошибка один раз (асинхронно)",
  "sync-error-once": "Ошибка один раз (синхронно)",
};

export default function MockMeetingWorkspace() {
  const [mode, setMode] = useState<MockAnalyzerMode>("success");
  const [scenarioId, setScenarioId] = useState(0);
  const [isConfirmShown, setIsConfirmShown] = useState(false);
  const [pendingMode, setPendingMode] = useState<MockAnalyzerMode | null>(null);
  const [copyMessage, setCopyMessage] = useState<string | null>(null);

  // Один экземпляр обработчика на сценарий. Новый экземпляр при изменении scenarioId.
  const analyzer = useMemo(() => new MockAnalyzer(mode), [scenarioId]);

  // Стабильная ссылка на analyze (без повторного bind при рендере).
  const analyzeMeeting: AnalyzeMeeting = useCallback(
    (transcript: string) => analyzer.analyze(transcript),
    [analyzer]
  );

  const handleConfirm = useCallback(() => {
    setIsConfirmShown(false);
    if (pendingMode !== null) {
      setMode(pendingMode);
      setPendingMode(null);
    }
    setScenarioId((id) => id + 1);
  }, [pendingMode]);

  const handleCancel = useCallback(() => {
    setIsConfirmShown(false);
    setPendingMode(null);
  }, []);

  const handleChangeScenario = useCallback((nextMode: MockAnalyzerMode) => {
    setPendingMode(nextMode);
    setIsConfirmShown(true);
  }, []);

  const handleReset = useCallback(() => {
    setPendingMode("success");
    setIsConfirmShown(true);
  }, []);

  const handleCopy = useCallback((text: string) => {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      setCopyMessage("Скопируйте текст вручную из поля ниже.");
      setTimeout(() => setCopyMessage(null), 3000);
      return;
    }
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopyMessage("Текст скопирован в буфер обмена.");
        setTimeout(() => setCopyMessage(null), 3000);
      })
      .catch(() => {
        setCopyMessage("Не удалось скопировать. Скопируйте текст вручную.");
        setTimeout(() => setCopyMessage(null), 3000);
      });
  }, []);

  return (
    <div className="mock-workspace">
      <div className="mock-banner" role="status">
        {DEMO_BANNER}
      </div>

      <div className="mock-controls">
        <h3 className="mock-controls__title">Тестовые сценарии</h3>

        <div className="mock-mode-group">
          <label className="mock-mode__label">Режим обработчика:</label>
          <button
            className={`mock-mode__button${mode === "success" ? " mock-mode__button--active" : ""}`}
            onClick={() => handleChangeScenario("success")}
            disabled={mode === "success"}
          >
            {MODE_LABELS.success}
          </button>
          <button
            className={`mock-mode__button${mode === "async-error-once" ? " mock-mode__button--active" : ""}`}
            onClick={() => handleChangeScenario("async-error-once")}
            disabled={mode === "async-error-once"}
          >
            {MODE_LABELS["async-error-once"]}
          </button>
          <button
            className={`mock-mode__button${mode === "sync-error-once" ? " mock-mode__button--active" : ""}`}
            onClick={() => handleChangeScenario("sync-error-once")}
            disabled={mode === "sync-error-once"}
          >
            {MODE_LABELS["sync-error-once"]}
          </button>
        </div>

        <div className="mock-fixture-group">
          <label className="mock-fixture__label">Тестовая расшифровка:</label>
          <button
            className="mock-fixture__button"
            onClick={() => handleCopy(FIXTURE_A_TRANSCRIPT)}
          >
            Fixture A: с поручениями
          </button>
          <button
            className="mock-fixture__button"
            onClick={() => handleCopy(FIXTURE_B_TRANSCRIPT)}
          >
            Fixture B: без поручений
          </button>
          {copyMessage && (
            <p className="mock-copy-message" role="status">
              {copyMessage}
            </p>
          )}
        </div>

        <div className="mock-reset-group">
          <button className="mock-reset__button" onClick={handleReset}>
            Сбросить сценарий
          </button>
        </div>
      </div>

      {isConfirmShown && (
        <div className="mock-reset__confirm">
          <p className="mock-reset__confirm-text">
            Смена сценария очистит текущий ввод и результат. Продолжить?
          </p>
          <button className="mock-reset__confirm-button" onClick={handleConfirm}>
            Да, сбросить
          </button>
          <button className="mock-reset__cancel-button" onClick={handleCancel}>
            Отмена
          </button>
        </div>
      )}

      {/* Ключ сценария изолирует рабочую область между сценариями. */}
      <MeetingWorkspace key={scenarioId} analyzeMeeting={analyzeMeeting} />

      <div className="mock-transcripts">
        <h3 className="mock-transcripts__title">Тексты для копирования</h3>
        <div className="mock-transcript">
          <h4 className="mock-transcript__label">Fixture A</h4>
          <pre className="mock-transcript__text">{FIXTURE_A_TRANSCRIPT}</pre>
        </div>
        <div className="mock-transcript">
          <h4 className="mock-transcript__label">Fixture B</h4>
          <pre className="mock-transcript__text">{FIXTURE_B_TRANSCRIPT}</pre>
        </div>
      </div>
    </div>
  );
}