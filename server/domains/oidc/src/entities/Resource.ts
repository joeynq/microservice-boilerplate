import { Thing } from "@domain/shared";
import { Entity, Property } from "@mikro-orm/core";

@Entity()
export class Resource extends Thing {
  @Property()
  identifier: string;

  @Property()
  name!: string;

  @Property()
  displayName!: string;

  @Property({ nullable: true })
  description?: string;

  @Property()
  secret!: string;

  @Property({ default: ["*"] })
  scopes?: string[] = [];

  @Property({ default: ["*"] })
  targetAudiences?: string[] = [];
}
