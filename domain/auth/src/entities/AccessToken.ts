import { Entity, OneToOne, Property } from "@mikro-orm/core";
import { Grantable } from "./Grantable";
import { TokenData } from "./TokenData";

@Entity({ discriminatorValue: "AccessToken" })
export class AccessTokenData extends TokenData {
  @Property()
  kind!: "AccessToken";

  @Property()
  gty!: string;
}

@Entity()
export class AccessToken extends Grantable {
  @OneToOne(() => AccessTokenData)
  data!: AccessTokenData;
}
