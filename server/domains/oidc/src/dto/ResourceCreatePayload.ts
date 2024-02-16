export interface ResourceCreatePayload {
  identifier: string;
  name: string;
  displayName?: string;
  description?: string;
  scopes?: string[];
}
