// Клиентский компонент рабочей области Meeting Brief (MB-01, MB-03, MB-06).
// Композиция TranscriptPanel, SummaryPanel, DecisionsPanel, ActionPlan, ResultToolbar.
// Состояние поднимается сюда через useMeetingAnalysis; данные передаются через props.
"use client";

import { useMeetingAnalysis } from "../hooks/useMeetingAnalysis";
import type { AnalyzeMeeting } from "../types/application";
import TranscriptPanel from "./TranscriptPanel";
import SummaryPanel from "./SummaryPanel";
import DecisionsPanel from "./DecisionsPanel";
import ActionPlan from "./ActionPlan";
import ResultToolbar from "./ResultToolbar";

export interface MeetingWorkspaceProps {
  analyzeMeeting?: AnalyzeMeeting;
}

export default function MeetingWorkspace({ analyzeMeeting }: MeetingWorkspaceProps) {
  const { transcript, analysisState, handleChange, handleAnalyze, handleRetry } =
    useMeetingAnalysis(analyzeMeeting);

  // Результат передаётся в панели только в состоянии success.
  // Во всех остальных состояниях — undefined.
  const summary = analysisState.status === "success" ? analysisState.result.summary : undefined;
  const decisions =
    analysisState.status === "success" ? analysisState.result.decisions : undefined;
  const openQuestions =
    analysisState.status === "success" ? analysisState.result.openQuestions : undefined;
  const tasks = analysisState.status === "success" ? analysisState.result.tasks : undefined;

  // Определяем, подключён ли обработчик анализа.
  const hasAnalyzer = Boolean(analyzeMeeting);

  return (
    <>
      <div className="workspace">
        <TranscriptPanel
          text={transcript}
          onChange={handleChange}
          onAnalyze={handleAnalyze}
          onRetry={handleRetry}
          hasAnalyzer={hasAnalyzer}
          status={analysisState.status}
          errorMessage={
            analysisState.status === "error" ? analysisState.message : undefined
          }
        />
        <SummaryPanel summary={summary} />
        <DecisionsPanel decisions={decisions} openQuestions={openQuestions} />
      </div>
      <ActionPlan tasks={tasks} />
      <ResultToolbar />
    </>
  );
}