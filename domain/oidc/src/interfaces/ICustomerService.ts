import { IService } from "@domain/shared";
import { Customer } from "../entities";
import { FilterQuery, QueryOrderMap } from "@mikro-orm/core";

export interface ICustomerService extends IService<Customer> {
  getByClientId(clientId: string): Promise<Customer | null>;
  search(query?: {
    where?: FilterQuery<Customer>;
    paging?: { cursor: number; limit: number };
    sort?: QueryOrderMap<Customer>;
  }): Promise<[Customer[], number]>;
}

export const ICustomerService: unique symbol = Symbol("ICustomerService");
