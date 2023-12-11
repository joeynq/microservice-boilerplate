import { Entity, OneToOne, Property } from "@mikro-orm/core";
import { Model } from "./Model";
import { TokenData } from "./TokenData";

@Entity({ discriminatorValue: "RegistrationAccessToken" })
export class RegistrationAccessTokenData extends TokenData {
  @Property()
  kind!: "RegistrationAccessToken";

  @Property()
  policies!: string[];
}

@Entity()
export class RegistrationAccessToken extends Model {
  @OneToOne()
  data!: RegistrationAccessTokenData;
}
