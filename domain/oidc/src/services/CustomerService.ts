import { BaseService, ISearchQuery } from "@domain/shared";
import { EntityManager, EntityRepository } from "@mikro-orm/core";
import { Customer } from "../entities";
import { ICustomerService } from "../interfaces";

export class CustomerService
  extends BaseService<Customer>
  implements ICustomerService
{
  entityName = Customer;

  private repository: EntityRepository<Customer>;

  init(em: EntityManager) {
    super.init(em);
    this.repository = this.em.getRepository(this.entityName);
  }

  async search(query?: ISearchQuery<Customer>): Promise<[Customer[], number]> {
    return this.em.findAndCount(this.entityName, query?.filter || {}, {
      limit: query?.paging?.limit || this.defaultLimit,
      offset: query?.paging?.cursor || 0,
      orderBy: query?.sort || this.defaultSort,
      populate: ["clients"],
    });
  }

  getByClientId(clientId: string): Promise<Customer | null> {
    return this.repository.findOne({ clients: { $in: [clientId] } });
  }

  async create(name: string) {
    const customer = this.createEntity({ name });
    await this.saveEntities(customer);
    return customer;
  }
}
