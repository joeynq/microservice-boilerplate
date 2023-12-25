import { BaseService } from "@domain/shared";
import { EntityManager, EntityRepository } from "@mikro-orm/core";
import { Client } from "../entities";
import { IClientService } from "../interfaces/IClientService";

export class ClientService
  extends BaseService<Client>
  implements IClientService
{
  entityName = Client;
  private repository: EntityRepository<Client>;

  constructor() {
    super();
  }

  init(em: EntityManager) {
    super.init(em);
    this.repository = this.em.getRepository(this.entityName);
  }

  public async getAll(): Promise<Client[]> {
    return this.repository.findAll();
  }
}
