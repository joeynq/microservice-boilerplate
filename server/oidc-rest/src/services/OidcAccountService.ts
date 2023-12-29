import { IAccountService, IClientService } from "@domain/oidc/interfaces";
import { EntityManager } from "@mikro-orm/core";
import { ensurePromise } from "@shared/utils";
import { AfterRoutesInit } from "@tsed/common";
import { Inject, Injectable, InjectorService } from "@tsed/di";
import { BadRequest } from "@tsed/exceptions";
import { Em } from "@tsed/mikro-orm";
import { OidcAccountsMethods } from "@tsed/oidc-provider";
import { AccountDTO } from "../dto";
import { accountToDto } from "../mapper";
import { Argon2 } from "./argon2";
import { InjectService } from "@module/infra";

@Injectable()
export class OidcAccountService {
  @Em() em: EntityManager;
  @Inject(Argon2) passwordService: Argon2;

  @InjectService("IAccountService") accountService: IAccountService;
  @InjectService("IClientService") clientService: IClientService;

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
