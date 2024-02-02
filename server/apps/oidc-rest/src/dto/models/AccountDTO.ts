import { Account as AccountEntity } from "@domain/oidc/entities";
import { wrap } from "@mikro-orm/core";
import { AutoMap, AutoMapper, Resource } from "@module/infra";
import { ensure } from "@shared/utils";
import { AdapterModel } from "@tsed/adapters";
import {
  AdditionalProperties,
  Email,
  Hidden,
  Name,
  Property,
} from "@tsed/schema";
import { ClaimDTO } from ".";

const { MapValue, MapTarget } = AutoMap(AccountEntity, {
  beforeMap: (source) => wrap(source).toJSON(),
});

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

  @Property()
  @MapValue("dateUpdate", { nullable: true })
  updated_at: Date;

  @Property()
  @MapValue((source) =>
    source.profile?.reduce(
      (acc, item) => ({ ...acc, [item.name]: item.value }),
      {},
    ),
  )
  @AdditionalProperties(true)
  profile?: Record<string, any>;

  @Hidden()
  password: string;

  get accountId() {
    return this._id;
  }

  async claims(use: string) {
    ensure(
      use === "id_token" || use === "userinfo",
      "Use should be `id_token` or `userinfo`",
    );
    const accountDtoToClaims = new AutoMapper(AccountDTO, ClaimDTO).ensure();
    const claims = accountDtoToClaims.map(this);
    console.log(this);
    console.log(claims);

    return claims;
  }
}
