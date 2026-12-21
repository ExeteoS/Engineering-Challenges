// Панель договорённостей и открытых вопросов.
// Получает данные через props; не зависит от источника данных.
// Два блока расположены вертикально.
import React from "react";
import type {
  MeetingDecision,
  MeetingOpenQuestion,
  MeetingOverview,
} from "../types/meeting";

interface DecisionsPanelProps {
  decisions?: MeetingOverview["decisions"];
  openQuestions?: MeetingOverview["openQuestions"];
}

const EMPTY_DECISIONS_TEXT = "Принятые договорённости не выявлены.";
const EMPTY_QUESTIONS_TEXT = "Открытые вопросы не выявлены.";
const EVIDENCE_LABEL = "Подтверждающий фрагмент";
const NO_DATA_DECISIONS_TEXT = "Принятые договорённости отобразятся здесь после обработки.";
const NO_DATA_QUESTIONS_TEXT = "Нерешённые вопросы отобразятся здесь после обработки.";

function renderSection(
  items: readonly MeetingDecision[] | readonly MeetingOpenQuestion[] | undefined,
  emptyText: string,
  undefinedText: string,
  renderItem: (item: MeetingDecision | MeetingOpenQuestion, index: number) => React.ReactNode
) {
  if (items === undefined) {
    return (
      <div className="panel__empty-state">
        <p className="panel__empty-text">{undefinedText}</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="panel__empty-state">
        <p className="panel__empty-text">{emptyText}</p>
      </div>
    );
  }

  return (
    <ul className="panel__list">
      {items.map(renderItem)}
    </ul>
  );
}

export default function DecisionsPanel({
  decisions,
  openQuestions,
}: DecisionsPanelProps) {
  return (
    <section className="panel panel--decisions">
      <h2 className="panel__title">Договорённости и вопросы</h2>

      <div className="panel card">
        <h3 className="panel__subtitle">Договорённости</h3>
        {renderSection(
          decisions,
          EMPTY_DECISIONS_TEXT,
          NO_DATA_DECISIONS_TEXT,
          (decision, index) => (
            <li key={index} className="panel__list-item">
              <p className="panel__list-text">{decision.description}</p>
              <details className="panel__details">
                <summary className="panel__details-summary">
                  {EVIDENCE_LABEL}
                </summary>
                <blockquote className="panel__blockquote">
                  {decision.evidence}
                </blockquote>
              </details>
            </li>
          )
        )}
      </div>

      <div className="panel card">
        <h3 className="panel__subtitle">Открытые вопросы</h3>
        {renderSection(
          openQuestions,
          EMPTY_QUESTIONS_TEXT,
          NO_DATA_QUESTIONS_TEXT,
          (question, index) => (
            <li key={index} className="panel__list-item">
              <p className="panel__list-text">{question.description}</p>
              {question.evidence?.trim() && (
                <details className="panel__details">
                  <summary className="panel__details-summary">
                    {EVIDENCE_LABEL}
                  </summary>
                  <blockquote className="panel__blockquote">
                    {question.evidence}
                  </blockquote>
                </details>
              )}
            </li>
          )
        )}
      </div>
    </section>
  );
}