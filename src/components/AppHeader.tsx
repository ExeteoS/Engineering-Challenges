// Шапка приложения и информация о модели MVP.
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
        <span className="app-header__label">
          AI · GPT-OSS 120B · Groq
        </span>
      </div>
    </header>
  );
}
