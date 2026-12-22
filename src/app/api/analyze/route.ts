import { analyzeMeeting } from "../../../modules/analysis/analysisService";
import type { AnalyzeResponse } from "../../../types/api";

const MAX_TRANSCRIPT_LENGTH = 20_000;

export async function POST(request: Request): Promise<Response> {
    let body: unknown;

    // Проверяем возможность прочитать JSON.
    try {
        body = await request.json();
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
    } catch {
        const response: AnalyzeResponse = {
            success: false,
            error: "Не удалось обработать встречу."
        };

        return Response.json(response, { status: 500 });
    }
}
