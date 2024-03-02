import { Thing } from "@domain/shared";
import { Entity, ManyToOne, Property, type Ref } from "@mikro-orm/core";
import { Member } from "./Member";

@Entity()
export class MemberAccessToken extends Thing {
  @ManyToOne(() => Member)
  member: Ref<Member>;

  @Property()
  provider: string;

  @Property()
  accessToken: string;

  @Property({ nullable: true })
  lastUsedAt?: Date;
}
