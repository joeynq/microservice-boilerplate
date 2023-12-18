import { EntityManager, Loaded, MikroORM, wrap } from "@mikro-orm/core";
import "@module/oidc";
import { ensure } from "@repo/utils/ensure";
import { Configuration, Injectable } from "@tsed/di";
import "@tsed/mikro-orm";
import { Client } from "@domain/auth/entities";
import { Client as Model } from "../dto";
import { convertToSnakeCase } from "@repo/utils";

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

  protected returnEntity(entity: Loaded<Client, never>[]): Model[];
  protected returnEntity(entity: Loaded<Client, never>): Model;
  protected returnEntity(
    entity: Loaded<Client, never> | Loaded<Client, never>[],
  ): Model | Model[] {
    if (Array.isArray(entity)) {
      return entity.map((e) => this.returnEntity(e));
    }

    const clientData = wrap(entity, true).toPOJO();
    console.log(clientData.scopes);

    return {
      ...convertToSnakeCase(clientData),
      _id: clientData._id,
      client_id: clientData._id,
      scope: clientData.scopes?.join(" ") ?? "",
    } as unknown as Model;
  }
}
