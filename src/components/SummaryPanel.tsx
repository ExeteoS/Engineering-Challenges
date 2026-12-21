// Панель резюме встречи.
// Получает текст резюме через проп; не зависит от источника данных.
import type { MeetingOverview } from "../types/meeting";

interface SummaryPanelProps {
  summary?: MeetingOverview["summary"];
}

export default function SummaryPanel({ summary }: SummaryPanelProps) {
  // Пустую или пробельную строку не считаем успешно полученным резюме.
  const hasSummary = typeof summary === "string" && summary.trim().length > 0;
  const summaryProvided = typeof summary === "string";

  return (
    <section className="panel panel--summary">
      <h2 className="panel__title">Резюме встречи</h2>
      {hasSummary ? (
        <div className="panel__summary">
          <p className="panel__summary-text">{summary}</p>
        </div>
      ) : summaryProvided ? (
        <div className="panel__empty-state">
          <p className="panel__empty-text">Резюме встречи недоступно</p>
        </div>
      ) : (
        <div className="panel__empty-state">
          <p className="panel__empty-text">
            Резюме отобразится здесь после обработки расшифровки.
          </p>
        </div>
      )}
    </section>
  );
}