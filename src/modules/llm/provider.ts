// Общий контракт взаимодействия с LLM-провайдерами.
// Ошибка ограничения частоты запросов провайдера.
export class ProviderRateLimitError extends Error {
    constructor() {
        super("Provider rate limit exceeded");
        this.name = "ProviderRateLimitError";
    }
}

export interface LLMProvider {
    generate(
        systemPrompt: string,
        userPrompt: string
    ): Promise<string>;
}
