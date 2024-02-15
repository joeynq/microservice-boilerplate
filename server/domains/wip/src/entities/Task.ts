import { Thing } from "@domain/shared";
import { Entity, Enum, ManyToOne, Property } from "@mikro-orm/core";
import { Membership } from "./Membership";
import { TaskStatus, TaskType } from "../value-objects/enums";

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
  assignee?: Membership;
}
