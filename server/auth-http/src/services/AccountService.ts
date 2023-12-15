import { Adapter, InjectAdapter } from "@tsed/adapters";
import { Injectable } from "@tsed/di";
import { OidcAccountsMethods } from "@tsed/oidc-provider";
import { Account } from "../dto";

@Injectable()
export class AccountService implements OidcAccountsMethods {
  @InjectAdapter("accounts", Account)
  adapter: Adapter<Account>;

  async findAccount(id: string) {
    return this.adapter.findById(id);
  }

  async authenticate(email: string, password: string) {
    const account = await this.adapter.findOne({ email });
    if (account?.password !== password) {
      return;
    }
    return account;
  }
}
