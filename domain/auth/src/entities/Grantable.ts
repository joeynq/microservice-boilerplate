import { Entity, Property } from "@mikro-orm/core";
import { Model } from "./Model";

@Entity({ abstract: true })
export abstract class Grantable extends Model {
  @Property({ nullable: true })
  grantId?: string;
}
