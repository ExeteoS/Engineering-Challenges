// Блок плана действий.
// Широкий блок под основной рабочей областью.
// Получает задачи через props; не анализирует текст и не назначает атрибуты автоматически.
import type { MeetingResult } from "../types/meeting";

interface ActionPlanProps {
  tasks?: MeetingResult["tasks"];
}

const EMPTY_TASKS_TEXT = "По результатам анализа задачи не выявлены.";
const NO_DATA_TEXT = "Задачи отобразятся здесь после обработки расшифровки.";
const NO_ASSIGNEES_TEXT = "Не указаны";
const NO_DEADLINE_TEXT = "Не указан";
const NO_SEQUENCE_TEXT = "Не определён";
const NO_EVIDENCE_TEXT = "Подтверждающий фрагмент недоступен";
const EVIDENCE_LABEL = "Подтверждающий фрагмент";

export default function ActionPlan({ tasks }: ActionPlanProps) {
  // Начальное состояние: результат ещё не получен.
  return (
    <section className="panel panel--action-plan">
      <h2 className="panel__title">План действий</h2>
      <table className="action-plan__table" aria-label="План действий">
        <thead>
          <tr>
            <th scope="col">Задача</th>
            <th scope="col">Ответственные</th>
            <th scope="col">Срок</th>
            <th scope="col">Порядок</th>
          </tr>
        </thead>
        <tbody>
          {tasks === undefined ? (
            <tr>
              <td colSpan={4} className="action-plan__empty">
                {NO_DATA_TEXT}
              </td>
            </tr>
          ) : tasks.length === 0 ? (
            <tr>
              <td colSpan={4} className="action-plan__empty">
                {EMPTY_TASKS_TEXT}
              </td>
            </tr>
          ) : (
            tasks.map((task, index) => (
              <tr key={index} className="action-plan__row">
                <td className="action-plan__cell">
                  <div className="action-plan__description">{task.description}</div>
                  {task.evidence?.trim() ? (
                    <details className="panel__details">
                      <summary className="panel__details-summary">
                        {EVIDENCE_LABEL}
                      </summary>
                      <blockquote className="panel__blockquote">
                        {task.evidence}
                      </blockquote>
                    </details>
                  ) : (
                    <p className="action-plan__no-evidence">
                      {NO_EVIDENCE_TEXT}
                    </p>
                  )}
                </td>
                <td className="action-plan__cell">
                  {task.assignees.length > 0 ? (
                    <span className="action-plan__assignees">
                      {task.assignees.join(", ")}
                    </span>
                  ) : (
                    <span className="action-plan__missing">{NO_ASSIGNEES_TEXT}</span>
                  )}
                </td>
                <td className="action-plan__cell">
                  {task.deadline ? (
                    <span className="action-plan__deadline">{task.deadline}</span>
                  ) : (
                    <span className="action-plan__missing">{NO_DEADLINE_TEXT}</span>
                  )}
                </td>
                <td className="action-plan__cell">
                  {task.sequence ? (
                    <span className="action-plan__sequence">{task.sequence}</span>
                  ) : (
                    <span className="action-plan__missing">{NO_SEQUENCE_TEXT}</span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}