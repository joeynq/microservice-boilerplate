import { Entity, OneToOne, Property } from "@mikro-orm/core";
import { Model } from "./Model";
import { Data } from "./Data";

@Entity()
class ReplayDetectionData extends Data {
  @Property()
  kind!: "ReplayDetection";
}

@Entity({ discriminatorValue: "ReplayDetection" })
export class ReplayDetection extends Model {
  @OneToOne(() => ReplayDetectionData)
  data!: ReplayDetectionData;
}
