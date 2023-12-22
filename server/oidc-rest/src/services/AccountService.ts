import { Account as AccountEntity } from "@domain/oidc/entities";
import { EntityManager } from "@mikro-orm/core";
import { Inject, Injectable } from "@tsed/di";
import { Em } from "@tsed/mikro-orm";
import { OidcAccountsMethods } from "@tsed/oidc-provider";
import { Argon2 } from "./argon2";
import { Account } from "src/dto";
import { accountToDto } from "src/mapper";

@Injectable()
export class AccountService implements OidcAccountsMethods {
  @Em()
  em: EntityManager;

  @Inject()
  passwordService: Argon2;

  async findAccount(id: string): Promise<Account | undefined> {
    const entity = await this.em.findOne(AccountEntity, { _id: id });
    if (!entity) {
      return;
    }

    return accountToDto.map(entity);
  }

  async create(email: string, password: string): Promise<Account | undefined> {
    const entity = new AccountEntity();
    entity.primaryEmail = email;
    entity.password = await this.passwordService.hash(password);
    await this.em.persistAndFlush(entity);
    return accountToDto.map(entity);
  }

  async authenticate(
    email: string,
    password: string,
  ): Promise<Account | undefined> {
    const entity = await this.em.findOne(AccountEntity, {
      primaryEmail: email,
      emailVerified: true,
      isDeleted: false,
    });
    if (!entity) {
      return;
    }

    await this.passwordService.verify(entity.password, password);
    return accountToDto.map(entity);
  }
}
