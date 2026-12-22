import type { MeetingResult } from "./meeting";

// Данные, которые клиент передаёт серверу.
export interface AnalyzeRequest {
    transcript: string;
}

// Результат обработки или описание ошибки.
export type AnalyzeResponse =
    | { success: true; result: MeetingResult }
    | { success: false; error: string };
