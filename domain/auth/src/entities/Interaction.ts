import { Entity, OneToOne } from "@mikro-orm/core";
import { Model } from "./Model";
import { InteractionData } from "./InteractionData";

@Entity()
export class Interaction extends Model {
  @OneToOne(() => InteractionData)
  data!: InteractionData;
}
