export const AI_PROVIDERS = {
  gemini: {
    name: "Google Gemini",
    models: [
      { id: "gemini-2.5-flash", label: "Gemini 2.5 Flash", tier: "fast", costPer1kTokens: 0.0001 },
      { id: "gemini-2.5-pro", label: "Gemini 2.5 Pro", tier: "balanced", costPer1kTokens: 0.00125 },
    ],
    default: "gemini-2.5-flash",
  },
  openai: {
    name: "OpenAI",
    models: [
      { id: "gpt-4.1-mini", label: "GPT-4.1 Mini", tier: "fast", costPer1kTokens: 0.0004 },
      { id: "gpt-4.1", label: "GPT-4.1", tier: "balanced", costPer1kTokens: 0.002 },
      { id: "o3-mini", label: "o3-mini", tier: "reasoning", costPer1kTokens: 0.0011 },
    ],
    default: "gpt-4.1-mini",
  },
  anthropic: {
    name: "Anthropic Claude",
    models: [
      { id: "claude-haiku-4-5", label: "Claude 4.5 Haiku", tier: "fast", costPer1kTokens: 0.0008 },
      { id: "claude-sonnet-4-5", label: "Claude 4.5 Sonnet", tier: "balanced", costPer1kTokens: 0.003 },
      { id: "claude-opus-4-5", label: "Claude 4.5 Opus", tier: "premium", costPer1kTokens: 0.015 },
    ],
    default: "claude-haiku-4-5",
  },
  deepseek: {
    name: "DeepSeek",
    models: [
      { id: "deepseek-chat", label: "DeepSeek V3", tier: "balanced", costPer1kTokens: 0.00027 },
      { id: "deepseek-reasoner", label: "DeepSeek R1", tier: "reasoning", costPer1kTokens: 0.00055 },
    ],
    default: "deepseek-chat",
  },
} as const;

export type AIProvider = keyof typeof AI_PROVIDERS;
export type AIModelTier = "fast" | "balanced" | "reasoning" | "premium";
