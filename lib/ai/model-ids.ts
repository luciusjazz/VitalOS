export const DEFAULT_FREE_MODEL = "google/gemini-3.5-flash-lite";
export const DEFAULT_PAID_MODEL = "anthropic/claude-sonnet-5.6";

// Aliases and retired OpenRouter IDs that may still be stored in user profiles.
const REPLACED_MODELS: Record<string, string> = {
    "free": DEFAULT_FREE_MODEL,
    "paid": DEFAULT_PAID_MODEL,
    "glm-4": "z-ai/glm-5.3-flash",
    "glm-5": "z-ai/glm-5",
    "thudm/glm-5": "z-ai/glm-5",
    "google/gemini-2.0-flash-001": DEFAULT_FREE_MODEL,
    "anthropic/claude-3.5-sonnet": DEFAULT_PAID_MODEL,
    "qwen/qwen3-vl-235b-a22b-thinking": "qwen/qwen3.7-plus",
    "deepseek/deepseek-r1": "deepseek/deepseek-r1-0528",
    "thudm/glm-4-9b-chat": "z-ai/glm-5.3-flash",
    "thudm/glm-4v-9b": "z-ai/glm-5.3-flash",
};

export function resolveModelId(modelId?: string | null): string {
    if (!modelId) return DEFAULT_FREE_MODEL;
    return REPLACED_MODELS[modelId] ?? modelId;
}
