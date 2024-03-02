import { Thing } from "@domain/shared";
import { Entity, Enum, ManyToOne, Property, type Ref } from "@mikro-orm/core";
import { TaskStatus, TaskType } from "../value-objects/enums";
import { Membership } from "./Membership";

@Entity()
export class Task extends Thing {
  @Property()
  indicator: string;

  @Property()
  title: string;

  @Property({ nullable: true })
  description?: string;

  @Enum({ items: () => TaskType })
  type: TaskType;

  @Enum({ items: () => TaskStatus, default: TaskStatus.Backlog })
  status?: TaskStatus = TaskStatus.Backlog;

  @Property({ default: false })
  important?: boolean = false;

  @Property()
  estimatedPoints: number;

  @Property({ nullable: true })
  startDate?: Date;

  @Property({ nullable: true })
  expectedEndDate: Date;

  @Property({ nullable: true })
  actualEndDate?: Date;

  @ManyToOne(() => Membership, { nullable: true })
  assignee?: Ref<Membership>;
}
