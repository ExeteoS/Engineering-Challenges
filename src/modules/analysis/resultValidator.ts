import type { MeetingResult } from "../../types/meeting";
const MAX_RESULT_LENGTH = 40_000;

// Проверка непустой строки.
function isText(value: unknown): value is string {
    return typeof value === "string" && value.trim().length > 0;
}

// Проверка объекта.
function isObject(
    value: unknown
): value is Record<string, unknown> {
    return typeof value === "object"
        && value !== null
        && !Array.isArray(value);
}

// Проверка допустимых полей объекта.
function hasOnlyKeys(
    value: Record<string, unknown>,
    keys: string[]
): boolean {
    return Object.keys(value).every(key => keys.includes(key));
}

// Проверка необязательного текстового значения.
function isNullableText(value: unknown): boolean {
    return value === null || isText(value);
}

// Проверка структуры результата и подлинности цитат.
export function isMeetingResult(
    value: unknown,
    transcript: string
): value is MeetingResult {

    const isEvidence = (evidence: unknown): boolean =>
        isText(evidence) && transcript.includes(evidence);

    if (
        !isObject(value) ||
        !hasOnlyKeys(value, [
            "summary", "decisions", "openQuestions", "tasks"
        ]) ||
        !isText(value.summary) ||
        !Array.isArray(value.decisions) ||
        !Array.isArray(value.openQuestions) ||
        !Array.isArray(value.tasks)
    ) {
        return false;
    }
    // Ограничиваем размер структурированного результата.
    if (JSON.stringify(value).length > MAX_RESULT_LENGTH) {
        return false;
    }

    return (
        value.decisions.every(item =>
            isObject(item) &&
            hasOnlyKeys(item, ["description", "evidence"]) &&
            isText(item.description) &&
            isEvidence(item.evidence)
        ) &&

        value.openQuestions.every(item =>
            isObject(item) &&
            hasOnlyKeys(item, ["description", "evidence"]) &&
            isText(item.description) &&
            (
                item.evidence === undefined ||
                isEvidence(item.evidence)
            )
        ) &&

        value.tasks.every(item =>
            isObject(item) &&
            hasOnlyKeys(item, [
                "description", "assignees",
                "deadline", "sequence", "evidence"
            ]) &&
            isText(item.description) &&
            Array.isArray(item.assignees) &&
            item.assignees.every(isText) &&
            isNullableText(item.deadline) &&
            isNullableText(item.sequence) &&
            isEvidence(item.evidence)
        )
    );
}
