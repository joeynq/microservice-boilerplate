export interface InteractionPageProps {
  uid: string;
  prompt?: "login" | "create" | "consent";
  profileSchema: any;
  account: {
    accountId: string;
  };
  client: {
    clientId: string;
    clientName: string;
    logoUri?: string;
  };
  details: {
    missingOIDCScope?: string[];
    missingResourceScopes?: Record<string, string[]>;
    missingOIDClaims?: string[];
  };
  title?: string;
  exitUrl?: string;
  view?: "login" | "create"
  dbg: {
    params: string;
    prompt: string;
  };
}
