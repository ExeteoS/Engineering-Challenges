// Панель договорённостей и открытых вопросов.
// Два отдельных блока с нейтральными начальными состояниями.
export default function DecisionsPanel() {
  return (
    <section className="panel panel--decisions">
      <h2 className="panel__title">Договорённости и вопросы</h2>
      <div className="decisions-grid">
        <div className="panel card">
          <h3 className="panel__subtitle">Договорённости</h3>
          <div className="panel__empty-state">
            <p className="panel__empty-text">
              Принятые договорённости отобразятся здесь после обработки.
            </p>
          </div>
        </div>
        <div className="panel card">
          <h3 className="panel__subtitle">Открытые вопросы</h3>
          <div className="panel__empty-state">
            <p className="panel__empty-text">
              Нерешённые вопросы отобразятся здесь после обработки.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}