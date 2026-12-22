// Детерминированный локальный мок-анализатор для функциональной проверки (F2.7).
// Один режим на экземпляр. Один внутренний флаг одноразовой ошибки.
// Стабильная ссылка на analyze, без повторного bind при рендере.
// Не является реализацией AI-анализа произвольного текста.
import type { MeetingResult } from "../../types/meeting";
import type { AnalyzeMeeting } from "../../types/application";
import {
  FIXTURE_A_RESULT,
  FIXTURE_A_TRANSCRIPT,
  FIXTURE_B_RESULT,
  FIXTURE_B_TRANSCRIPT,
} from "./mockFixtures";

// Искусственная задержка для наблюдения состояния processing.
const MOCK_DELAY_MS = 1500;

export type MockAnalyzerMode = "success" | "async-error-once" | "sync-error-once";

interface MatchedFixture {
  transcript: string;
  result: MeetingResult;
}

const FIXTURES: MatchedFixture[] = [
  { transcript: FIXTURE_A_TRANSCRIPT, result: FIXTURE_A_RESULT },
  { transcript: FIXTURE_B_TRANSCRIPT, result: FIXTURE_B_RESULT },
];

// Искусственная задержка без setTimeout-политики отмены.
const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export class MockAnalyzer {
  private readonly mode: MockAnalyzerMode;
  // Один внутренний флаг одноразовой ошибки на экземпляр.
  private pendingError: boolean;

  constructor(mode: MockAnalyzerMode) {
    this.mode = mode;
    this.pendingError = mode !== "success";
  }

  // Сопоставление входного текста с известными фикстурами.
  // Внешние пробельные символы игнорируются.
  private findFixture(transcript: string): MeetingResult | null {
    const normalizedInput = transcript.trim();
    for (const fixture of FIXTURES) {
      if (fixture.transcript.trim() === normalizedInput) {
        // Независимый экземпляр результата при каждом успешном вызове.
        return JSON.parse(JSON.stringify(fixture.result));
      }
    }
    return null;
  }

  analyze: AnalyzeMeeting = (transcript: string): Promise<MeetingResult> => {
    // При sync-error-once выбрасываем исключение непосредственно до создания Promise.
    const shouldFail = this.pendingError;
    this.pendingError = false;

    if (this.mode === "sync-error-once" && shouldFail) {
      throw new Error("Mock sync error");
    }

    const promise = (async () => {
      await delay(MOCK_DELAY_MS);

      // При async-error-once отклоняем Promise после задержки.
      if (this.mode === "async-error-once" && shouldFail) {
        throw new Error("Mock async error");
      }

      const result = this.findFixture(transcript);
      if (!result) {
        throw new Error("Mock: unknown transcript");
      }
      return result;
    })();

    return promise;
  };
}