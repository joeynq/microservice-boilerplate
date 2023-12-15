import { ClientMetadata } from "oidc-provider";

export interface OidcClientsMethods {
  findClients(): Promise<ClientMetadata[]>;
}
