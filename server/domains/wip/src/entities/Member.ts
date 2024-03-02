import { Thing } from "@domain/shared";
import { Collection, Entity, Enum, OneToMany, Property } from "@mikro-orm/core";
import { MemberPosition } from "../value-objects/enums";
import { MemberAccessToken } from "./MemberAccessToken";
import { Membership } from "./Membership";

@Entity()
export class Member extends Thing {
  @Property()
  identifier: string;

  @Property({ nullable: true })
  firstName?: string;

  @Property({ nullable: true })
  lastName?: string;

  @Property({ nullable: true })
  email?: string;

  @Enum({ items: () => MemberPosition, nullable: true })
  position?: MemberPosition;

  @OneToMany(() => Membership, (pm) => pm.member)
  projectMemberships = new Collection<Membership>(this);

  @OneToMany(() => MemberAccessToken, (pm) => pm.member)
  accessTokens = new Collection<MemberAccessToken>(this);
}
