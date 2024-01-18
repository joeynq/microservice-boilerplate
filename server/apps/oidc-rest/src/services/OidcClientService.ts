import { IClientService } from "@domain/oidc/interfaces";
import { ClientService } from "@domain/oidc/services";
import { EntityManager, MikroORM } from "@mikro-orm/core";
import "@module/oidc";
import { ensure } from "@shared/utils/ensure";
import { Configuration, Injectable } from "@tsed/di";
import "@tsed/mikro-orm";
import { clientToDto } from "../mapper/client";

@Injectable()
export class OidcClientService {
  orm: Promise<MikroORM>;
  em: EntityManager;
  _service: IClientService;

  async service() {
    if (!this.em) {
      const orm = await this.orm;
      this.em = orm.em.fork();
      this._service = new ClientService();
    }
    this._service?.init(this.em);
    return this._service;
  }

  constructor(@Configuration() config: Configuration) {
    const contextName =
      config.oidc.plugins?.extends?.mikroOrmContext ?? "default";
    const option = config.mikroOrm?.find((o) => o.contextName === contextName);

    ensure(option, `MikroORM context "${contextName}" not found`);

    this.orm = MikroORM.init(option);
  }

  async findClients() {
    const service = await this.service();
    const clients = await service.getAll();
    return clientToDto.mapArray(clients).map((client) => {
      return client.toPlainObject();
    });
  }
}
