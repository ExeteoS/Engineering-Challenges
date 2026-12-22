// Общий контракт взаимодействия с LLM-провайдерами.
export interface LLMProvider {
    generate(
        systemPrompt: string,
        userPrompt: string
    ): Promise<string>;
}
