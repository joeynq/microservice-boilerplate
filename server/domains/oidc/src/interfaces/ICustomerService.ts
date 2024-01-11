import { IService } from "@domain/shared";
import { Customer } from "../entities";

export interface ICustomerService extends IService<Customer> {
  getByClientId(clientId: string): Promise<Customer | null>;
  create(name: string): Promise<Customer>;
}

export const ICustomerService: unique symbol = Symbol("ICustomerService");
