import { createAnthropic } from "@ai-sdk/anthropic";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { AIProvider } from "@/lib/ai/models";

export function getAIModel(provider: AIProvider, modelId: string) {
  switch (provider) {
    case "gemini": {
      const geminiKey = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY;
      if (!geminiKey) {
        throw new Error(
          "GEMINI_API_KEY is missing (fallback: GOOGLE_GENERATIVE_AI_API_KEY)",
        );
      }
      return createGoogleGenerativeAI({ apiKey: geminiKey })(modelId);
    }
    case "openai":
      return createOpenAI({ apiKey: process.env.OPENAI_API_KEY })(modelId);
    case "anthropic":
      return createAnthropic({ apiKey: process.env.ANTHROPIC_API_KEY })(modelId);
    case "deepseek":
      return createOpenAI({
        apiKey: process.env.DEEPSEEK_API_KEY,
        baseURL: "https://api.deepseek.com",
      })(modelId);
    default:
      throw new Error(`Unknown provider: ${provider}`);
  }
}
