import { Thing } from "@domain/shared";
import { Collection, Entity, Enum, OneToMany, Property } from "@mikro-orm/core";
import { MemberPosition } from "../value-objects/enums";
import { Membership } from "./Membership";

@Entity()
export class Member extends Thing {
  @Property()
  identifier: string;

  @Property()
  firstName: string;

  @Property()
  lastName: string;

  @Property()
  email: string;

  @Enum({ items: () => MemberPosition, nullable: true })
  position?: MemberPosition;

  @OneToMany(() => Membership, (pm) => pm.member)
  projectMemberships = new Collection<Membership>(this);
}
