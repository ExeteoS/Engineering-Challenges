import { analyzeMeeting } from "../../../modules/analysis/analysisService";
import { ProviderRateLimitError } from "../../../modules/llm/provider";
import type { AnalyzeResponse } from "../../../types/api";

const MAX_TRANSCRIPT_LENGTH = 20_000;
const MAX_BODY_BYTES = 128 * 1024;

export async function POST(request: Request): Promise<Response> {
    let body: unknown;

    // Ограничиваем фактический размер HTTP-тела до разбора JSON.
    try {
        const reader = request.body?.getReader();
        const decoder = new TextDecoder("utf-8", { fatal: true });
        let size = 0;
        let raw = "";

        if (reader) {
            try {
                while (true) {
                    const { done, value } = await reader.read();

                    if (done) break;

                    size += value.byteLength;

                    if (size > MAX_BODY_BYTES) {
                        await reader.cancel().catch(() => {});
                        return Response.json(
                            {
                                success: false,
                                error: "Превышен допустимый размер запроса."
                            },
                            { status: 413 }
                        );
                    }

                    raw += decoder.decode(value, { stream: true });
                }

                raw += decoder.decode();
            } finally {
                reader.releaseLock();
            }
        }

        body = JSON.parse(raw);
    } catch {
        return Response.json(
            { success: false, error: "Некорректный JSON." },
            { status: 400 }
        );
    }

    // Проверяем структуру запроса и наличие текста.
    if (
        typeof body !== "object" ||
        body === null ||
        !("transcript" in body) ||
        typeof body.transcript !== "string" ||
        !body.transcript.trim()
    ) {
        return Response.json(
            { success: false, error: "Введите текст встречи." },
            { status: 400 }
        );
    }

    // Ограничиваем объём текста для анализа.
    if (body.transcript.length > MAX_TRANSCRIPT_LENGTH) {
        return Response.json(
            {
                success: false,
                error: "Расшифровка превышает допустимый размер."
            },
            { status: 413 }
        );
    }

    // Выполняем анализ и контролируем возможные ошибки.
    try {
        const result = await analyzeMeeting(body.transcript);

        const response: AnalyzeResponse = {
            success: true,
            result
        };

        return Response.json(response);
    } catch (error) {
        if (error instanceof ProviderRateLimitError) {
            return Response.json(
                {
                    success: false,
                    error: "Достигнут лимит запросов. Попробуйте позже."
                },
                { status: 429 }
            );
        }

        const response: AnalyzeResponse = {
            success: false,
            error: "Не удалось обработать встречу."
        };

        return Response.json(response, { status: 500 });
    }
}
