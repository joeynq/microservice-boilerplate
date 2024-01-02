/* eslint-disable no-case-declarations */
import { Account, Client } from "@domain/oidc/entities";
import { EntityManager } from "@mikro-orm/core";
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
}
