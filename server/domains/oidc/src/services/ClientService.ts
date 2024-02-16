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

  init(em: EntityManager) {
    super.init(em);
    this.repository = this.em.getRepository(this.entityName);
  }

  public async getAll(): Promise<Client[]> {
    return this.repository.findAll();
  }

  public async getByClientId(clientId: string) {
    return this.repository.findOne({ _id: clientId });
  }

  public async getByIdentifier(identifier: string) {
    return this.repository.findOne({ identifier });
  }
}
