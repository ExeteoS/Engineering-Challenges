import AppHeader from "../components/AppHeader";
import LiveMeetingWorkspace from "../components/LiveMeetingWorkspace";

// Серверный компонент: компоновка основной страницы.
export default function HomePage() {
  return (
    <main className="page">
      <AppHeader />
      <section className="introduction">
        <p className="introduction__text">
          Преобразуйте расшифровку встречи в структурированное резюме,
          договорённости и план действий.
          Текст отправляется внешней AI-модели для анализа.
          Не вводите конфиденциальные данные.
        </p>
      </section>
      <LiveMeetingWorkspace />
    </main>
  );
}
