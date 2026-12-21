// Типизированная часть протокола встречи (MB-01, DATA-CONTRACT).
// Представляет только реализуемую UI-часть будущего серверного контракта,
// не является завершённой схемой API.

export interface MeetingDecision {
  description: string;
  evidence: string;
}

export interface MeetingOpenQuestion {
  description: string;
  evidence?: string;
}

export interface MeetingOverview {
  summary: string;
  decisions: MeetingDecision[];
  openQuestions: MeetingOpenQuestion[];
}