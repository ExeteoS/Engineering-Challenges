import type { MeetingResult } from "../../types/meeting";
import { GroqProvider } from "../llm/groqProvider";
import { ANALYSIS_SYSTEM_PROMPT } from "./prompt";
import { isMeetingResult } from "./resultValidator";

export async function analyzeMeeting(
    transcript: string
): Promise<MeetingResult> {

    const apiKey = process.env.GROQ_API_KEY;
    const model = process.env.GROQ_MODEL;

    if (!apiKey || !model) {
        throw new Error("Missing LLM configuration");
    }

    const provider = new GroqProvider(apiKey, model);

    const content = await provider.generate(
        ANALYSIS_SYSTEM_PROMPT,
        transcript
    );

    const result: unknown = JSON.parse(content);

    // Не передаём клиенту непроверенные данные.
    if (!isMeetingResult(result, transcript)) {
        throw new Error("Invalid analysis result");
    }

    return result;
}
