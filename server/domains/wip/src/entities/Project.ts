import { Thing } from "@domain/shared";
import {
  Collection,
  Embedded,
  Entity,
  OneToMany,
  Property,
} from "@mikro-orm/core";
import { Membership } from "./Membership";
import { ProjectSetting } from "./ProjectSetting";
import { Sprint } from "./Sprint";

@Entity()
export class Project extends Thing {
  @Property()
  name: string;

  @Property({ nullable: true })
  taskUrlPatter?: string;

  @Property({ nullable: true })
  branchUrlPattern?: string;

  @Embedded({ entity: () => ProjectSetting, nullable: true })
  settings?: ProjectSetting;

  @OneToMany(() => Membership, (pm) => pm.project)
  memberships = new Collection<Membership>(this);

  @Property({ nullable: true })
  startDate?: Date;

  @Property({ nullable: true })
  expectedEndDate?: Date;

  @Property({ nullable: true })
  actualEndDate?: Date;

  @OneToMany(() => Sprint, (s) => s.project)
  sprints = new Collection<Sprint>(this);
}
