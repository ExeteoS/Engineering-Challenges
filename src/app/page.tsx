import AppHeader from "../components/AppHeader";
import TranscriptPanel from "../components/TranscriptPanel";
import SummaryPanel from "../components/SummaryPanel";
import DecisionsPanel from "../components/DecisionsPanel";
import ActionPlan from "../components/ActionPlan";
import ResultToolbar from "../components/ResultToolbar";

// Страница Meeting Brief — статический визуальный каркас.
// Композиция функциональных областей без бизнес-логики.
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
      <div className="workspace">
        <TranscriptPanel />
        <SummaryPanel />
        <DecisionsPanel />
      </div>
      <ActionPlan />
      <ResultToolbar />
    </main>
  );
}
