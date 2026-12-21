// Состояние жизненного цикла анализа встречи (MB-01, MB-03, MB-06).
// Дискриминированное объединение исключает конфликтующие флаги isLoading/isSuccess/isError.
// meeting.ts не модифицируется: MeetingResult остаётся без изменений.
import type { MeetingResult } from "./meeting";

export type AnalysisState =
  | { status: "idle" }
  | { status: "processing" }
  | { status: "success"; result: MeetingResult }
  | { status: "error"; message: string };

// Внутренняя граница между управлением состоянием и будущим обработчиком.
// Не HTTP-контракт, не реализация API.
export type AnalyzeMeeting = (transcript: string) => Promise<MeetingResult>;