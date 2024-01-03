import { BaseService } from "@domain/shared";
import { Customer } from "../entities";
import { ICustomerService } from "../interfaces";
import {
  EntityManager,
  EntityRepository,
  FilterQuery,
  QueryOrderMap,
} from "@mikro-orm/core";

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

  getByClientId(clientId: string): Promise<Customer | null> {
    return this.repository.findOne({ clients: { $in: [clientId] } });
  }

  search(query?: {
    where?: FilterQuery<Customer>;
    paging?: { cursor: number; limit: number };
    sort?: QueryOrderMap<Customer>;
  }): Promise<[Customer[], number]> {
    return this.repository.findAndCount(query?.where || {}, {
      limit: query?.paging?.limit,
      offset: query?.paging?.cursor,
      orderBy: query?.sort,
    });
  }
}
