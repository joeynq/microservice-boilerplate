export interface ResourceCreatePayload {
  identifier: string;
  name: string;
  customerId: string;
  displayName?: string;
  description?: string;
  scopes?: string[];
}
