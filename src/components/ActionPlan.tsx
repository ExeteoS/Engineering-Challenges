// Блок плана действий.
// Широкий блок под основной рабочей областью.
// Нет фиктивных задач — отображается начальное состояние.
export default function ActionPlan() {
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
          <tr>
            <td colSpan={4} className="action-plan__empty">
              Задачи отобразятся здесь после обработки расшифровки.
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}