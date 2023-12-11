import { Entity, Property } from "@mikro-orm/core";
import { Data } from "./Data";

interface Params {
  prompt?: string;
  max_age?: number;
  ui_locales?: string;
  id_token_hint?: string;
  login_hint?: string;
  acr_values?: string;
  scope?: string;
  audience?: string;
  claims?: string;
  request?: string;
  request_uri?: string;
  code_challenge?: string;
  code_challenge_method?: string;
}

interface Session {
  uid: string;
  acr?: string;
  amr?: string[];
  cookie?: string;
  accountId?: string;
}

interface InteractionResult {
  login?: {
    account: string;
    remember?: boolean;
    ts?: number;
  };
  consent?: {
    rejectedScopes?: string[];
    rejectedClaims?: string[];
    replace?: boolean;
  };
  error?: {
    error: string;
    error_description?: string;
    error_uri?: string;
  };
}

@Entity()
export class InteractionData extends Data {
  @Property()
  kind!: "Interaction";

  @Property()
  uid!: string;

  @Property()
  returnTo!: string;

  @Property()
  params!: Params;

  @Property({ nullable: true })
  session?: Session;

  @Property({ nullable: true })
  lastSubmission?: {
    uid: string;
    params: Params;
    session?: Session;
  };

  @Property({ nullable: true })
  signed?: string[];

  @Property({ nullable: true })
  result?: InteractionResult;
}
