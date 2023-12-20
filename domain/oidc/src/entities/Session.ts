import { Entity, OneToOne, Property } from "@mikro-orm/core";
import { Model } from "./Model";
import { SessionData } from "./SessionData";

@Entity()
export class Session extends Model {
  @OneToOne(() => SessionData)
  data!: SessionData;

  @Property()
  uid!: string;
}
