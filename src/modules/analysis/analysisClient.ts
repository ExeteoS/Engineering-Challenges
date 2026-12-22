import type { AnalyzeRequest, AnalyzeResponse } from "../../types/api";
import type { AnalyzeMeeting } from "../../types/application";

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

    const data: AnalyzeResponse = await response.json();

    if (!response.ok || data.success !== true) {
        throw new Error("Meeting analysis failed");
    }

    return data.result;
};
