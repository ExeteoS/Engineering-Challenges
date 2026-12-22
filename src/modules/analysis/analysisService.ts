import type { MeetingResult } from "../../types/meeting";
import { MockAnalyzer } from "./mockAnalyzer";
import { isMeetingResult } from "./resultValidator";

// Временный локальный провайдер анализа.
const provider = new MockAnalyzer("success");

export async function analyzeMeeting(
    transcript: string
): Promise<MeetingResult> {

    const result: unknown = await provider.analyze(transcript);

    // Не передаём клиенту непроверенные данные.
    if (!isMeetingResult(result, transcript)) {
        throw new Error("Invalid analysis result");
    }

    return result;
}
