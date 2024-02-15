import { Thing } from "@domain/shared";
import { Entity, ManyToOne, Property } from "@mikro-orm/core";
import { Project } from "./Project";

@Entity()
export class Sprint extends Thing {
  @ManyToOne(() => Project, { nullable: true, onDelete: "cascade" })
  project: Project;

  @Property()
  sprintNumber: number;

  @Property()
  storyPointsExpected: number;

  @Property({ default: 0 })
  storyPointsCompleted?: number = 0;

  @Property()
  startDate: Date;

  @Property()
  endDate: Date;

  @Property({ default: false })
  isComplete?: boolean = false;
}
