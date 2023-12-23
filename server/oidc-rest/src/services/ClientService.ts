import { Client } from "@domain/oidc/entities";
import { EntityManager, Loaded, MikroORM } from "@mikro-orm/core";
import "@module/oidc";
import { ensure } from "@repo/utils/ensure";
import { Configuration, Injectable } from "@tsed/di";
import "@tsed/mikro-orm";
import { clientToDto } from "src/mapper/client";
import { ClientDTO } from "../dto";

@Injectable()
export class ClientService {
  orm: Promise<MikroORM>;
  em: EntityManager;

  async db() {
    const orm = await this.orm;
    if (!this.em) {
      this.em = orm.em.fork();
    }
    return this.em;
  }

  constructor(@Configuration() config: Configuration) {
    const contextName = config.oidc.plugins?.mikroOrm?.contextName ?? "default";
    const option = config.mikroOrm?.find((o) => o.contextName === contextName);

    ensure(option, `MikroORM context "${contextName}" not found`);

    this.orm = MikroORM.init(option);
  }

  async findClients() {
    const db = await this.db();
    const clients = await db.find(Client, {});
    return this.returnEntity(clients);
  }

  protected returnEntity(entity: Loaded<Client, never>[]): ClientDTO[];
  protected returnEntity(entity: Loaded<Client, never>): ClientDTO;
  protected returnEntity(
    entity: Loaded<Client, never> | Loaded<Client, never>[],
  ): ClientDTO | ClientDTO[] {
    if (Array.isArray(entity)) {
      return clientToDto.mapArray(entity);
    }

    return clientToDto.map(entity);
  }
}
