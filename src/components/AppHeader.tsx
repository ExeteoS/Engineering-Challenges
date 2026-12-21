// Шапка приложения Meeting Brief.
// Неактивные области явно помечены атрибутом disabled.
export default function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <h1 className="app-header__title">Meeting Brief</h1>
        <p className="app-header__tagline">
          Инструмент анализа и структурирования встреч
        </p>
      </div>
      <div className="app-header__controls">
        <div className="app-header__control-group">
          <label htmlFor="model-select" className="app-header__label">
            Модель
          </label>
          <select id="model-select" disabled className="app-header__select">
            <option>Выбор модели недоступен</option>
          </select>
        </div>
        <button disabled className="app-header__button">Настройки</button>
        <button disabled className="app-header__button app-header__button--accent" aria-label="Вход в личный кабинет">
          Вход
        </button>
      </div>
    </header>
  );
}