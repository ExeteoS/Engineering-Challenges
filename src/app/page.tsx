import AppHeader from "../components/AppHeader";
import MeetingWorkspace from "../components/MeetingWorkspace";

// Страница Meeting Brief — серверный компонент.
// Рабочая область инкапсулирована в клиентском компоненте MeetingWorkspace.
export default function HomePage() {
  return (
    <main className="page">
      <AppHeader />
      <section className="introduction">
        <p className="introduction__text">
          Преобразуйте расшифровку встречи в структурированное резюме,
          договорённости и план действий.
        </p>
      </section>
      <MeetingWorkspace />
    </main>
  );
}
