import { Thing } from "@domain/shared";
import {
  Collection,
  Entity,
  ManyToOne,
  OneToMany,
  Property,
  type Ref,
} from "@mikro-orm/core";
import { MembershipStatus } from "../value-objects/enums";
import { Member } from "./Member";
import { Project } from "./Project";
import { Task } from "./Task";

@Entity()
export class Membership extends Thing {
  @ManyToOne(() => Project)
  project: Ref<Project>;

  @ManyToOne(() => Member)
  member: Ref<Member>;

  @Property({ default: false })
  isLead?: boolean = false;

  @Property({ default: false })
  isOwner?: boolean = false;

  @Property({ default: MembershipStatus.Invited })
  membership?: MembershipStatus = MembershipStatus.Invited;

  @OneToMany(() => Task, (pm) => pm.assignee)
  tasks = new Collection<Task>(this);
}
