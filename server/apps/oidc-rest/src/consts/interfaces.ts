export interface PromptDetail {
  name: "login" | "consent" | string;
  reasons: string[];
  details: Record<string, unknown>;
}
