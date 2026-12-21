// Панель действий с результатом.
// Все действия пока неактивны. Сохранение доступно только авторизованным.
export default function ResultToolbar() {
  return (
    <div className="toolbar">
      <p className="toolbar__note">
        Экспорт доступен без регистрации. Для сохранения в архиве необходимо войти в аккаунт.
      </p>
      <div className="toolbar__group">
        <button disabled className="toolbar__button">Редактировать</button>
        <button disabled className="toolbar__button">Сохранить</button>
        <button disabled className="toolbar__button">PDF</button>
        <button disabled className="toolbar__button">DOCX</button>
        <button disabled className="toolbar__button">Markdown</button>
      </div>
    </div>
  );
}