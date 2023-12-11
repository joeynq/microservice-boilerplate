import { Entity, OneToOne, Property } from "@mikro-orm/core";
import { Model } from "./Model";
import { Data } from "./Data";

@Entity()
class ReplayDetectionData extends Data {}

@Entity({ discriminatorValue: "ReplayDetection" })
export class ReplayDetection extends Model {
  @Property()
  kind = "ReplayDetection";

  @OneToOne(() => ReplayDetectionData)
  data!: ReplayDetectionData;
}
