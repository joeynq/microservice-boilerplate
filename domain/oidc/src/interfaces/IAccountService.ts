import { IService } from "@domain/shared";
import { Account, Profile } from "../entities";
import { Loaded, RequiredEntityData } from "@mikro-orm/core";

export interface IAccountService extends IService<Account> {
  getByEmail(email: string): Promise<Loaded<Account> | null>;
  register(
    email: string,
    hashedPassword: string,
    customerId: string,
    profile?: RequiredEntityData<Profile>,
  ): Promise<Loaded<Account> | undefined>;
}

export const IAccountService: unique symbol = Symbol("IAccountService");
