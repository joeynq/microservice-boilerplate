/* eslint-disable no-case-declarations */
import { Account, Client } from "@domain/oidc/entities";
import {
  ClientAuthMethod,
  GrantType,
  Group,
  ResponseType,
  Scope,
} from "@domain/oidc/value-objects";
import { Dictionary, EntityManager } from "@mikro-orm/core";
import { AdapterModel } from "@tsed/adapters";
import { OIDCRedisAdapter } from "@tsed/adapters-redis";
import { Em } from "@tsed/mikro-orm";
import { accountToDto } from "../mapper";
import { clientToDto } from "../mapper/client";

export class OidcAdapter<T extends AdapterModel> extends OIDCRedisAdapter<T> {
  @Em("default") protected em: EntityManager;

  async findById(id: string) {
    switch (this.collectionName) {
      case "Account":
        const entity = await this.em.findOne(Account, { _id: id });
        if (!entity) {
          return undefined;
        }
        return accountToDto.map(entity) as unknown as T;
      case "Client":
        const client = await this.em.findOne(Client, { _id: id });
        if (!client) {
          return undefined;
        }
        return clientToDto.map(client).toPlainObject() as unknown as T;
      default:
        return super.findById(id);
    }
  }

  async upsert(id: string, payload: T) {
    switch (this.collectionName) {
      case "Client":
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        const data = payload as any as import("oidc-provider").ClientMetadata;
        const entity = this.em.create(Client, {
          _id: id,
          identifier: String(data.identifier),
          clientName: data.client_name!,
          clientSecret: data.client_secret || "(none)",
          group: (data.group as Group) || Group.Client,
          grantTypes: (data.grant_types as GrantType[]) || [
            GrantType.AuthenticationCode,
          ],
          responseTypes: (data.response_types as ResponseType[]) || [
            ResponseType.Code,
          ],
          scopes: (data.scope?.split(" ") as Scope[]) || [
            Scope.OpenId,
            Scope.OfflineAccess,
          ],
          redirectUris: data.redirect_uris || [],
          tokenEndpointAuthMethod:
            (data.token_endpoint_auth_method as ClientAuthMethod) ||
            ClientAuthMethod.None,
          webhook: {
            account: data.webhook_account as string,
          },
          data: data.data as Dictionary,
        });
        await this.em.persistAndFlush(entity);
        return clientToDto.map(entity).toPlainObject() as unknown as T;
      case "Account":
      default:
        return super.upsert(id, payload);
    }
  }
}
