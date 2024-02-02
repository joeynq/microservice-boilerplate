import { IService } from "@domain/shared";
import { Loaded } from "@mikro-orm/core";
import { Account } from "../entities";

export interface IAccountService extends IService<Account> {
  getByEmail(email: string): Promise<Loaded<Account> | null>;
  register(
    email: string,
    hashedPassword: string,
    customerId: string,
    profile?: Record<string, any>,
  ): Promise<Loaded<Account> | undefined>;
}

export const IAccountService: unique symbol = Symbol("IAccountService");
