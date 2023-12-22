import { Account as AccountEntity } from "@domain/oidc/entities";
import { wrap } from "@mikro-orm/core";
import { AutoMap } from "@module/infra";
import { getFullName } from "@repo/utils";
import { AdapterModel } from "@tsed/adapters";
import {
  AdditionalProperties,
  Email,
  Hidden,
  Name,
  Property,
} from "@tsed/schema";

export const {
  MapValue,
  MapTarget,
  createMapper: createAccountMapper,
} = AutoMap(AccountEntity, {
  beforeMap: (source) => wrap(source).toJSON(),
});

@AdditionalProperties(true)
@MapTarget()
export class Account implements AdapterModel {
  @Name("id")
  @MapValue()
  _id: string;

  @Email()
  @MapValue()
  email: string;

  @Property()
  @Name("email_verified")
  @MapValue("emailVerified", (value) => !!value)
  emailVerified: boolean;

  @MapValue((dto) =>
    getFullName(dto.profile?.givenName, dto.profile?.familyName),
  )
  fullName: string;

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
