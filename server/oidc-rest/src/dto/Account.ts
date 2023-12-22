import { Account as AccountEntity } from "@domain/oidc/entities";
import { wrap } from "@mikro-orm/core";
import { AutoMap } from "@module/infra";
import { AdapterModel } from "@tsed/adapters";
import {
  AdditionalProperties,
  Email,
  Hidden,
  Name,
  Property,
} from "@tsed/schema";

export const {
  MapFromProp,
  MapFrom,
  createMapper: createAccountMapper,
} = AutoMap(AccountEntity, {
  beforeMap: (source) => wrap(source).toJSON(),
});

@AdditionalProperties(true)
@MapFrom()
export class Account implements AdapterModel {
  @Name("id")
  @MapFromProp()
  _id: string;

  @Email()
  @MapFromProp()
  email: string;

  @Property()
  @Name("email_verified")
  @MapFromProp("emailVerified", (value) => !!value)
  emailVerified: boolean;

  @Hidden()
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
