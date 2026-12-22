import { ProviderRateLimitError, type LLMProvider } from "./provider";

export class GroqProvider implements LLMProvider {
    constructor(
        private readonly apiKey: string,
        private readonly model: string
    ) {}

    async generate(
        systemPrompt: string,
        userPrompt: string
    ): Promise<string> {

        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${this.apiKey}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: [
                        { role: "system", content: systemPrompt },
                        { role: "user", content: userPrompt }
                    ],
                    response_format: { type: "json_object" },
                    reasoning_effort: "low",
                    max_completion_tokens: 4096
                }),
                signal: AbortSignal.timeout(30_000),
                cache: "no-store"
            }
        );

        if (response.status === 429) {
            throw new ProviderRateLimitError();
        }

        if (!response.ok) {
            throw new Error(`Groq HTTP error: ${response.status}`);
        }

        const data = await response.json();
        const choice = data?.choices?.[0];
        const content = choice?.message?.content;

        // Не принимаем незавершённую генерацию.
        if (
            choice?.finish_reason !== "stop" ||
            typeof content !== "string" ||
            !content.trim()
        ) {
            throw new Error("Invalid Groq response");
        }

        return content;
    }
}
