import { IClientService } from "@domain/oidc/interfaces";
import { EntityManager, MikroORM } from "@mikro-orm/core";
import { InjectService } from "@module/infra";
import "@module/oidc";
import { ensure } from "@shared/utils/ensure";
import { Configuration, Injectable } from "@tsed/di";
import "@tsed/mikro-orm";
import { clientToDto } from "../mapper/client";

@Injectable()
export class OidcClientService {
  orm: Promise<MikroORM>;
  em: EntityManager;

  @InjectService(IClientService, undefined, "$afterInit")
  service: IClientService;

  constructor(@Configuration() config: Configuration) {
    const contextName =
      config.oidc.plugins?.extends?.mikroOrmContext ?? "default";
    const option = config.mikroOrm?.find((o) => o.contextName === contextName);

    ensure(option, `MikroORM context "${contextName}" not found`);

    this.orm = MikroORM.init(option);
  }

  async findClients() {
    const clients = await this.service.getAll();
    return clientToDto.mapArray(clients).map((client) => {
      return client.toPlainObject();
    });
  }
}
