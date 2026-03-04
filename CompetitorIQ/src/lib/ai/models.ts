export const AI_PROVIDERS = {
  gemini: {
    name: "Google Gemini",
    models: [
      {
        id: "gemini-2.5-flash",
        label: "Gemini 2.5 Flash",
        tier: "fast",
        costPer1kTokens: 0.0001,
      },
    ],
    default: "gemini-2.5-flash",
  },
  openai: {
    name: "OpenAI",
    models: [{ id: "gpt-4.1-mini", label: "GPT-4.1 Mini", tier: "fast", costPer1kTokens: 0.0004 }],
    default: "gpt-4.1-mini",
  },
  anthropic: {
    name: "Anthropic Claude",
    models: [
      {
        id: "claude-haiku-4-5",
        label: "Claude 4.5 Haiku",
        tier: "fast",
        costPer1kTokens: 0.0008,
      },
    ],
    default: "claude-haiku-4-5",
  },
  deepseek: {
    name: "DeepSeek",
    models: [{ id: "deepseek-chat", label: "DeepSeek V3", tier: "balanced", costPer1kTokens: 0.00027 }],
    default: "deepseek-chat",
  },
} as const;

export type AIProvider = keyof typeof AI_PROVIDERS;
