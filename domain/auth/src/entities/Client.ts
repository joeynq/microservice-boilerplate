import { Entity, OneToOne } from "@mikro-orm/core";
import { ClientMetadata } from "./ClientMetadata";
import { Model } from "./Model";

@Entity()
export class Client extends Model {
  @OneToOne(() => ClientMetadata)
  data!: ClientMetadata;
}
