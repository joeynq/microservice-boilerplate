import { Account as AccountEntity } from "@domain/oidc/entities";
import { wrap } from "@mikro-orm/core";
import { AutoMap, Resource } from "@module/infra";
import { AdapterModel } from "@tsed/adapters";
import {
  AdditionalProperties,
  Email,
  Hidden,
  Name,
  Property,
} from "@tsed/schema";

const { MapValue, MapTarget } = AutoMap(AccountEntity, {
  beforeMap: (source) => wrap(source).toJSON(),
});

@AdditionalProperties(true)
@MapTarget()
@Resource("Account")
export class AccountDTO implements AdapterModel {
  @Name("id")
  @MapValue()
  _id: string;

  @Email()
  @MapValue("primaryEmail")
  email: string;

  @Property()
  @Name("email_verified")
  @MapValue("emailVerified")
  email_verified: boolean;

  @Property()
  @MapValue("phoneNumber.phoneNumber", { nullable: true })
  phone_number?: string;

  @Property()
  @MapValue("phoneNumber.verified", { nullable: true })
  phone_number_verified?: boolean;

  @Hidden()
  @MapValue("password")
  password: string;

  [key: string]: unknown;

  get accountId() {
    return this._id;
  }

  async claims() {
    return {
      sub: this._id,
      email: this.email,
      email_verified: this.emailVerified,
    };
  }
}
