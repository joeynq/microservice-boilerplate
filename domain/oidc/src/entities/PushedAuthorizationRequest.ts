import { Entity, OneToOne, Property } from "@mikro-orm/core";
import { Model } from "./Model";
import { TokenData } from "./TokenData";

@Entity({ discriminatorValue: "PushedAuthorizationRequest" })
export class PushedAuthorizationRequestData extends TokenData {
  @Property()
  request!: object;
}

@Entity()
export class PushedAuthorizationRequest extends Model {
  @OneToOne()
  data!: PushedAuthorizationRequestData;
}
