import { Entity, OneToOne, Property } from "@mikro-orm/core";
import { Model } from "./Model";
import { TokenData } from "./TokenData";

@Entity({ discriminatorValue: "InitialAccessToken" })
export class InitialAccessTokenData extends TokenData {
  @Property()
  policies!: string[];
}

@Entity()
export class InitialAccessToken extends Model {
  @OneToOne()
  data!: InitialAccessTokenData;
}
