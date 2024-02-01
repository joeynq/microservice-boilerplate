export interface PromptDetail {
  name: "login" | "consent" | string;
  reasons: string[];
  details: Record<string, unknown>;
}

export const NeedPrompt = {
  NO_NEED_TO_PROMPT: false,
  REQUEST_PROMPT: true,
};
