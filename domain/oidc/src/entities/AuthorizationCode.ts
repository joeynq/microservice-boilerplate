import { Entity, Property } from "@mikro-orm/core";
import { Grantable } from "./Grantable";

@Entity()
export class AuthorizationCode extends Grantable {
  @Property({ type: "jsonb", nullable: true })
  data?: object;
}
