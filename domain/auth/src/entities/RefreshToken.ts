import { Entity, OneToOne, Property } from "@mikro-orm/core";
import { Grantable } from "./Grantable";
import { TokenData } from "./TokenData";

@Entity({ discriminatorValue: "RefreshToken" })
export class RefreshTokenData extends TokenData {
  @Property()
  kind!: "RefreshToken";

  @Property()
  rotations!: number;

  @Property()
  iiat!: number;

  @Property()
  gty!: string;
}

@Entity()
export class RefreshToken extends Grantable {
  @OneToOne(() => RefreshTokenData)
  data!: RefreshTokenData;
}
