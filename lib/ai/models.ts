import { createOpenAI } from "@ai-sdk/openai";
import { resolveModelId } from "@/lib/ai/model-ids";

const openrouter = createOpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
});

export const getModel = (modelId: string) => openrouter(resolveModelId(modelId));
