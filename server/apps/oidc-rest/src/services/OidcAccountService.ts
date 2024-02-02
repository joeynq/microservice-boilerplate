import { IAccountService, IClientService } from "@domain/oidc/interfaces";
import { EntityManager } from "@mikro-orm/core";
import { InjectService } from "@module/infra";
import { OidcAccountsService } from "@module/oidc";
import { ensurePromise } from "@shared/utils";
import { Inject, Injectable } from "@tsed/di";
import { BadRequest } from "@tsed/exceptions";
import { Em } from "@tsed/mikro-orm";
import { type OidcAccountsMethods } from "@tsed/oidc-provider";
import { AccountDTO } from "../dto/models";
import { accountToDto } from "../mapper";
import { Argon2 } from "./argon2";

@Injectable({ provide: OidcAccountsService })
export class OidcAccountService implements OidcAccountsMethods {
  @Em() em: EntityManager;
  @Inject(Argon2) passwordService: Argon2;

  @InjectService("IAccountService") accountService: IAccountService;
  @InjectService("IClientService") clientService: IClientService;

  async findAccount(id: string) {
    const entity = await this.accountService.getById(id);
    if (!entity) {
      return undefined;
    }
    return accountToDto.map(entity) as any;
  }

  async create(
    email: string,
    password: string,
    clientId: string,
  ): Promise<AccountDTO> {
    const client = await ensurePromise(
      this.clientService.getById(clientId),
      new BadRequest("Invalid client"),
    );
    const hashedPassword = await this.passwordService.hash(password);
    const account = await ensurePromise(
      this.accountService.register(
        email,
        hashedPassword,
        client.customer.unwrap()._id,
      ),
    );
    return accountToDto.map(account);
  }

  async authenticate(email: string, password: string): Promise<AccountDTO> {
    const account = await ensurePromise(this.accountService.getByEmail(email));
    await this.passwordService.verify(account.password, password);
    return accountToDto.map(account);
  }
}
