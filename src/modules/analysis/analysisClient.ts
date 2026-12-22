import type { AnalyzeRequest, AnalyzeResponse } from "../../types/api";
import type { AnalyzeMeeting } from "../../types/application";

// Ошибка ограничения запросов сервером или WAF.
export class AnalysisRateLimitError extends Error {
    constructor() {
        super("Analysis rate limit exceeded");
        this.name = "AnalysisRateLimitError";
    }
}

// Клиентский адаптер серверного API анализа.
export const analyzeMeeting: AnalyzeMeeting = async (transcript) => {
    const request: AnalyzeRequest = { transcript };

    const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(request)
    });

    // WAF может вернуть 429 без JSON.
    if (response.status === 429) {
        throw new AnalysisRateLimitError();
    }

    const data: AnalyzeResponse = await response.json();

    if (!response.ok || data.success !== true) {
        throw new Error("Meeting analysis failed");
    }

    return data.result;
};
