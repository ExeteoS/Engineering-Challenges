// Поле ввода расшифровки встречи.
// Кнопка обработки неактивна до реализации серверной логики.
export default function TranscriptPanel() {
  return (
    <section className="panel panel--transcript">
      <h2 className="panel__title">Расшифровка встречи</h2>
      <p className="panel__hint">
        Вставьте неструктурированный текст встречи для последующего анализа.
      </p>
      <div className="panel__field">
        <label htmlFor="transcript-input" className="visually-hidden">
          Текст расшифровки встречи
        </label>
        <textarea
          id="transcript-input"
          className="panel__textarea"
          placeholder="Вставьте здесь расшифровку встречи…"
          rows={12}
        />
      </div>
      <button disabled className="panel__button">
        Обработать встречу
      </button>
    </section>
  );
}