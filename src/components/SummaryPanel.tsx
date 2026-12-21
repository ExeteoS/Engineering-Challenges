// Панель резюме встречи.
// Нейтральное начальное состояние — результат появится после обработки.
export default function SummaryPanel() {
  return (
    <section className="panel panel--summary">
      <h2 className="panel__title">Резюме встречи</h2>
      <div className="panel__empty-state">
        <p className="panel__empty-text">
          Резюме отобразится здесь после обработки расшифровки.
        </p>
      </div>
    </section>
  );
}