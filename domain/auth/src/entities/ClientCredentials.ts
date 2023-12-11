import { Entity, Property } from "@mikro-orm/core";
import { Model } from "./Model";

@Entity()
export class ClientCredentials extends Model {
  @Property({ type: "jsonb", nullable: true })
  data?: object;
}
