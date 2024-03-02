import { BaseConnectionConfig } from "./IConnector";
import { BaseConnection } from "./BaseConnector";

export interface BasicTokenConnectionConfig extends BaseConnectionConfig {
  username: string;
  password: string;
}

export abstract class BasicTokenConnection<
  Config extends BasicTokenConnectionConfig = BasicTokenConnectionConfig,
> extends BaseConnection<Config> {
  protected getToken(): string {
    return Buffer.from(
      `${this.config.username}:${this.config.password}`,
    ).toString("base64");
  }

  getAuthorizationHeader(): string {
    return `Basic ${this.getToken()}`;
  }
}
