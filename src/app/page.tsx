import AppHeader from "../components/AppHeader";
import MockMeetingWorkspace from "../components/MockMeetingWorkspace";

// Страница Meeting Brief — серверный компонент.
// Единственное изменение относительно baseline: MeetingWorkspace заменён на MockMeetingWorkspace.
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
      <MockMeetingWorkspace />
    </main>
  );
}
