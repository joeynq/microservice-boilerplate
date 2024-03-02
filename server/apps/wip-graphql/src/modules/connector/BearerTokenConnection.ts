import { BaseConnectionConfig } from "./IConnector";
import { BaseConnection } from "./BaseConnector";

export interface BearerTokenConnectionConfig extends BaseConnectionConfig {
  token: string;
}

export abstract class BearerTokenConnection<
  Config extends BearerTokenConnectionConfig = BearerTokenConnectionConfig,
> extends BaseConnection<Config> {
  getAuthorizationHeader(): string {
    return `Bearer ${this.config.token}`;
  }
}
