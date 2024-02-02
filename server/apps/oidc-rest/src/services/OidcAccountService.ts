import { IAccountService, IClientService } from "@domain/oidc/interfaces";
import { Dictionary, EntityManager } from "@mikro-orm/core";
import { InjectService } from "@module/infra";
import { OidcAccountsService } from "@module/oidc";
import { ensurePromise } from "@shared/utils";
import { Constant, Inject, Injectable, Provider } from "@tsed/di";
import { BadRequest } from "@tsed/exceptions";
import { Em } from "@tsed/mikro-orm";
import { OidcProvider, type OidcAccountsMethods } from "@tsed/oidc-provider";
import { AccountDTO } from "../dto/models";
import { accountToDto } from "../mapper";
import { Argon2 } from "./argon2";

export interface AuthParams {
  hint?: string;
  prompt?:
    | "login"
    | "none"
    | "select_account"
    | "consent"
  clientId?: string;
  redirectUri?: string;
  idTokenHint?: string;
  scope?: string;
  view?: "email_verification" | "reset_password" | "login" | "create"
}

@Injectable({ provide: OidcAccountsService })
export class OidcAccountService implements OidcAccountsMethods {
  @Em() em: EntityManager;
  @Inject(Argon2) passwordService: Argon2;
  @Inject() oidc: OidcProvider;

  @Constant("oidc.path") path: string;

  @InjectService(IAccountService) accountService: IAccountService;
  @InjectService(IClientService, undefined, "$afterInit") clientService: IClientService;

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
    profile?: Dictionary<any>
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
        profile
      ),
    );
    return accountToDto.map(account);
  }

  async authenticate(email: string, password: string): Promise<AccountDTO> {
    const account = await ensurePromise(this.accountService.getByEmail(email));
    await this.passwordService.verify(account.password, password);
    return accountToDto.map(account);
  }

  buildAuthUrl(params: AuthParams) {
    const authParams: Record<string, string | undefined> = {
      login_hint: params.hint,
      prompt: params.prompt,
      client_id: params.clientId,
      redirect_uri: params.redirectUri,
      response_type: "code",
      scope: params.scope,
      view: params.view
    };

    Object.keys(authParams).forEach(
      (key) => authParams[key] === undefined && delete authParams[key]
    );

    const query = new URLSearchParams(
      authParams as Record<string, string>
    ).toString();

    return this.oidc.getIssuer() + this.path +  "/auth?" + query;
  }
  
}
