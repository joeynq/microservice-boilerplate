import { Adapter, InjectAdapter } from "@tsed/adapters";
import { Injectable } from "@tsed/di";
import { OidcAccountsMethods } from "@tsed/oidc-provider";
import { Account } from "../dto/Account";

@Injectable()
export class AccountService implements OidcAccountsMethods {
  @InjectAdapter("accounts", Account)
  adapter: Adapter<Account>;

  async findAccount(id: string) {
    return this.adapter.findById(id);
  }

  async authenticate(email: string) {
    return this.adapter.findOne({ email });
  }
}
