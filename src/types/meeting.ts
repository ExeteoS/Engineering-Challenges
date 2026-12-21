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

// Конкретное поручение из плана действий встречи.
// Является предварительным UI-контрактом, не окончательной схемой сервера.
export interface MeetingTask {
  description: string;
  assignees: string[];
  deadline: string | null;
  sequence: string | null;
  evidence: string;
}

// Полный результат анализа встречи: все четыре раздела протокола.
// Наследует поля MeetingOverview и добавляет задачи.
export interface MeetingResult extends MeetingOverview {
  tasks: MeetingTask[];
}