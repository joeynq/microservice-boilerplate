export interface InteractionPageProps {
  uid: string;
  prompt?: "login" | "register" | "consent";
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
  dbg: {
    params: string;
    prompt: string;
  };
}
